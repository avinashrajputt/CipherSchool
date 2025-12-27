require('dotenv').config();
const mongoose = require('mongoose');
const Assignment = require('../models/Assignment');

const sampleAssignments = [
  {
    title: "Select All Employees",
    description: "Easy",
    question: "Write a SQL query to retrieve all columns from the 'employees' table.",
    sampleTables: [
      {
        tableName: "employees",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "department", dataType: "TEXT" },
          { columnName: "salary", dataType: "INTEGER" }
        ],
        rows: [
          { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
          { id: 2, name: "Jane Smith", department: "Marketing", salary: 65000 },
          { id: 3, name: "Bob Johnson", department: "Engineering", salary: 80000 },
          { id: 4, name: "Alice Williams", department: "HR", salary: 60000 }
        ]
      }
    ],
    expectedOutput: {
      type: "table",
      value: [
        { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
        { id: 2, name: "Jane Smith", department: "Marketing", salary: 65000 },
        { id: 3, name: "Bob Johnson", department: "Engineering", salary: 80000 },
        { id: 4, name: "Alice Williams", department: "HR", salary: 60000 }
      ]
    }
  },
  {
    title: "Filter High Salary Employees",
    description: "Easy",
    question: "Write a SQL query to find all employees with a salary greater than 70000.",
    sampleTables: [
      {
        tableName: "employees",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "department", dataType: "TEXT" },
          { columnName: "salary", dataType: "INTEGER" }
        ],
        rows: [
          { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
          { id: 2, name: "Jane Smith", department: "Marketing", salary: 65000 },
          { id: 3, name: "Bob Johnson", department: "Engineering", salary: 80000 },
          { id: 4, name: "Alice Williams", department: "HR", salary: 60000 }
        ]
      }
    ],
    expectedOutput: {
      type: "table",
      value: [
        { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
        { id: 3, name: "Bob Johnson", department: "Engineering", salary: 80000 }
      ]
    }
  },
  {
    title: "Count Employees by Department",
    description: "Medium",
    question: "Write a SQL query to count the number of employees in each department. Show department name and count.",
    sampleTables: [
      {
        tableName: "employees",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "department", dataType: "TEXT" },
          { columnName: "salary", dataType: "INTEGER" }
        ],
        rows: [
          { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
          { id: 2, name: "Jane Smith", department: "Marketing", salary: 65000 },
          { id: 3, name: "Bob Johnson", department: "Engineering", salary: 80000 },
          { id: 4, name: "Alice Williams", department: "HR", salary: 60000 },
          { id: 5, name: "Charlie Brown", department: "Engineering", salary: 70000 }
        ]
      }
    ],
    expectedOutput: {
      type: "table",
      value: [
        { department: "Engineering", count: 3 },
        { department: "HR", count: 1 },
        { department: "Marketing", count: 1 }
      ]
    }
  },
  {
    title: "Join Employees and Departments",
    description: "Medium",
    question: "Write a SQL query to join employees with their department information and show employee name, department name, and department location.",
    sampleTables: [
      {
        tableName: "employees",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "dept_id", dataType: "INTEGER" },
          { columnName: "salary", dataType: "INTEGER" }
        ],
        rows: [
          { id: 1, name: "John Doe", dept_id: 1, salary: 75000 },
          { id: 2, name: "Jane Smith", dept_id: 2, salary: 65000 },
          { id: 3, name: "Bob Johnson", dept_id: 1, salary: 80000 }
        ]
      },
      {
        tableName: "departments",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "location", dataType: "TEXT" }
        ],
        rows: [
          { id: 1, name: "Engineering", location: "Building A" },
          { id: 2, name: "Marketing", location: "Building B" },
          { id: 3, name: "HR", location: "Building C" }
        ]
      }
    ],
    expectedOutput: {
      type: "table",
      value: [
        { name: "John Doe", dept_name: "Engineering", location: "Building A" },
        { name: "Jane Smith", dept_name: "Marketing", location: "Building B" },
        { name: "Bob Johnson", dept_name: "Engineering", location: "Building A" }
      ]
    }
  },
  {
    title: "Find Second Highest Salary",
    description: "Hard",
    question: "Write a SQL query to find the second highest salary from the employees table.",
    sampleTables: [
      {
        tableName: "employees",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "salary", dataType: "INTEGER" }
        ],
        rows: [
          { id: 1, name: "John Doe", salary: 75000 },
          { id: 2, name: "Jane Smith", salary: 65000 },
          { id: 3, name: "Bob Johnson", salary: 90000 },
          { id: 4, name: "Alice Williams", salary: 80000 }
        ]
      }
    ],
    expectedOutput: {
      type: "single_value",
      value: 80000
    }
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing assignments
    await Assignment.deleteMany({});
    console.log('Cleared existing assignments');

    // Insert sample assignments
    await Assignment.insertMany(sampleAssignments);
    console.log(`Inserted ${sampleAssignments.length} sample assignments`);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
