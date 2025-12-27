const UserProgress = require('../models/UserProgress');

class ProgressController {
  /**
   * Get user progress for all assignments
   */
  async getUserProgress(req, res) {
    try {
      const { userId } = req.params;

      const progress = await UserProgress.find({ userId })
        .populate('assignmentId', 'title description')
        .sort({ lastAttempt: -1 });

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch user progress',
        message: error.message
      });
    }
  }

  /**
   * Get progress for a specific assignment
   */
  async getAssignmentProgress(req, res) {
    try {
      const { userId, assignmentId } = req.params;

      const progress = await UserProgress.findOne({ userId, assignmentId })
        .populate('assignmentId');

      if (!progress) {
        return res.json({
          success: true,
          data: null,
          message: 'No progress found for this assignment'
        });
      }

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch assignment progress',
        message: error.message
      });
    }
  }

  /**
   * Update progress (mark as completed)
   */
  async updateProgress(req, res) {
    try {
      const { userId, assignmentId } = req.params;
      const { isCompleted, sqlQuery } = req.body;

      const progress = await UserProgress.findOneAndUpdate(
        { userId, assignmentId },
        {
          $set: {
            isCompleted,
            sqlQuery,
            lastAttempt: new Date()
          }
        },
        { new: true, upsert: true }
      );

      res.json({
        success: true,
        data: progress,
        message: 'Progress updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update progress',
        message: error.message
      });
    }
  }
}

module.exports = new ProgressController();
