const llmService = require('../services/llmService');
const Assignment = require('../models/Assignment');

class HintController {
  /**
   * Generate a hint for the user's SQL query
   */
  async getHint(req, res) {
    try {
      const { assignmentId, userQuery } = req.body;

      // Get assignment details
      const assignment = await Assignment.findById(assignmentId);
      if (!assignment) {
        return res.status(404).json({
          success: false,
          error: 'Assignment not found'
        });
      }

      // Generate hint using LLM
      const hint = await llmService.generateHint(
        assignment.question,
        userQuery || '',
        assignment.sampleTables
      );

      res.json({
        success: true,
        hint
      });
    } catch (error) {
      console.error('Hint generation error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to generate hint',
        message: error.message
      });
    }
  }
}

module.exports = new HintController();
