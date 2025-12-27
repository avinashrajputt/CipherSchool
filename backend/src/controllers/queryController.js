const sandboxService = require('../services/sandboxService');
const Assignment = require('../models/Assignment');
const UserProgress = require('../models/UserProgress');

class QueryController {
  /**
   * Initialize a workspace for an assignment
   */
  async initializeWorkspace(req, res) {
    try {
      const { assignmentId, userId } = req.body;

      // Generate unique workspace ID
      const workspaceId = `${userId}_${assignmentId}_${Date.now()}`;

      // Get assignment details
      const assignment = await Assignment.findById(assignmentId);
      if (!assignment) {
        return res.status(404).json({
          success: false,
          error: 'Assignment not found'
        });
      }

      // Create workspace schema
      await sandboxService.createWorkspace(workspaceId);

      // Setup tables with sample data
      await sandboxService.setupAssignmentTables(
        workspaceId,
        assignment.sampleTables
      );

      res.json({
        success: true,
        workspaceId,
        message: 'Workspace initialized successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to initialize workspace',
        message: error.message
      });
    }
  }

  /**
   * Execute SQL query in workspace
   */
  async executeQuery(req, res) {
    try {
      const { workspaceId, sqlQuery, userId, assignmentId } = req.body;

      if (!sqlQuery || !sqlQuery.trim()) {
        return res.status(400).json({
          success: false,
          error: 'SQL query is required'
        });
      }

      // Execute the query
      const result = await sandboxService.executeQuery(workspaceId, sqlQuery);

      // Update user progress
      if (userId && assignmentId) {
        await UserProgress.findOneAndUpdate(
          { userId, assignmentId },
          {
            $set: { sqlQuery, lastAttempt: new Date() },
            $inc: { attemptCount: 1 }
          },
          { upsert: true }
        );
      }

      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to execute query',
        message: error.message
      });
    }
  }

  /**
   * Check if query result matches expected output
   */
  async verifyQuery(req, res) {
    try {
      const { assignmentId, queryResult } = req.body;

      const assignment = await Assignment.findById(assignmentId);
      if (!assignment) {
        return res.status(404).json({
          success: false,
          error: 'Assignment not found'
        });
      }

      const isCorrect = this.compareResults(
        queryResult,
        assignment.expectedOutput
      );

      res.json({
        success: true,
        isCorrect,
        message: isCorrect ? 'Correct solution!' : 'Result does not match expected output'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to verify query',
        message: error.message
      });
    }
  }

  /**
   * Compare query result with expected output
   */
  compareResults(queryResult, expectedOutput) {
    try {
      const resultStr = JSON.stringify(queryResult.rows);
      const expectedStr = JSON.stringify(expectedOutput.value);
      return resultStr === expectedStr;
    } catch {
      return false;
    }
  }

  /**
   * Get table data for preview
   */
  async getTableData(req, res) {
    try {
      const { workspaceId, tableName } = req.params;

      const result = await sandboxService.getTableData(workspaceId, tableName);

      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch table data',
        message: error.message
      });
    }
  }

  /**
   * Cleanup workspace
   */
  async cleanupWorkspace(req, res) {
    try {
      const { workspaceId } = req.params;

      await sandboxService.cleanupWorkspace(workspaceId);

      res.json({
        success: true,
        message: 'Workspace cleaned up successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to cleanup workspace',
        message: error.message
      });
    }
  }
}

module.exports = new QueryController();
