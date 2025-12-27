const express = require('express');
const router = express.Router();
const queryController = require('../controllers/queryController');

// Initialize workspace for assignment
router.post('/initialize', queryController.initializeWorkspace);

// Execute SQL query
router.post('/execute', queryController.executeQuery);

// Verify query result
router.post('/verify', queryController.verifyQuery);

// Get table data
router.get('/table/:workspaceId/:tableName', queryController.getTableData);

// Cleanup workspace
router.delete('/workspace/:workspaceId', queryController.cleanupWorkspace);

module.exports = router;
