const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  question: {
    type: String,
    required: true
  },
  sampleTables: [{
    tableName: {
      type: String,
      required: true
    },
    columns: [{
      columnName: {
        type: String,
        required: true
      },
      dataType: {
        type: String,
        required: true
      }
    }],
    rows: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    }
  }],
  expectedOutput: {
    type: {
      type: String,
      enum: ['table', 'single_value', 'column', 'count', 'row'],
      required: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Assignment', assignmentSchema);
