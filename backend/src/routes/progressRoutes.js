const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');

// Get all progress for a user
router.get('/user/:userId', progressController.getUserProgress);

// Get progress for specific assignment
router.get('/user/:userId/assignment/:assignmentId', progressController.getAssignmentProgress);

// Update progress
router.put('/user/:userId/assignment/:assignmentId', progressController.updateProgress);

module.exports = router;
