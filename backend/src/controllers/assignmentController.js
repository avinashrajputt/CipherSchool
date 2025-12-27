const Assignment = require('../models/Assignment');

class AssignmentController {
  /**
   * Get all assignments
   */
  async getAllAssignments(req, res) {
    try {
      const assignments = await Assignment.find()
        .select('title description question createdAt')
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        data: assignments
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch assignments',
        message: error.message
      });
    }
  }

  /**
   * Get a single assignment by ID with full details
   */
  async getAssignmentById(req, res) {
    try {
      const { id } = req.params;
      const assignment = await Assignment.findById(id);

      if (!assignment) {
        return res.status(404).json({
          success: false,
          error: 'Assignment not found'
        });
      }

      res.json({
        success: true,
        data: assignment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch assignment',
        message: error.message
      });
    }
  }

  /**
   * Create a new assignment (Admin use)
   */
  async createAssignment(req, res) {
    try {
      const assignment = new Assignment(req.body);
      await assignment.save();

      res.status(201).json({
        success: true,
        data: assignment,
        message: 'Assignment created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: 'Failed to create assignment',
        message: error.message
      });
    }
  }
}

module.exports = new AssignmentController();
