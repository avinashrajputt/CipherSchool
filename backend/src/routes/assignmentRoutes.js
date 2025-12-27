const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController');

// Get all assignments
router.get('/', assignmentController.getAllAssignments);

// Get assignment by ID
router.get('/:id', assignmentController.getAssignmentById);

// Create new assignment (Admin)
router.post('/', assignmentController.createAssignment);

module.exports = router;
