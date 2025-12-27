const express = require('express');
const router = express.Router();
const hintController = require('../controllers/hintController');

// Get hint for SQL query
router.post('/', hintController.getHint);

module.exports = router;
