/**
 * Lab 9: Task Routes
 * CSC4035 Web Programming and Technologies
 *
 * Define all task-related routes here.
 * Uses the task controller for request handling.
 *
 * Complete all the TODO sections.
 */

const express = require('express');
const router = express.Router();

// Import controller
const taskController = require('../controllers/taskController');

// Import validation middleware
const { validateTask, validateId } = require('../middleware/validation');

// ============================================
// Task Routes
// ============================================

// TODO: GET / - Get all tasks
// Route: GET /api/tasks
// Controller: taskController.getAllTasks


// TODO: GET /:id - Get single task by ID
// Route: GET /api/tasks/:id
// Middleware: validateId
// Controller: taskController.getTask


// TODO: POST / - Create a new task
// Route: POST /api/tasks
// Middleware: validateTask
// Controller: taskController.createTask


// TODO: PUT /:id - Update a task
// Route: PUT /api/tasks/:id
// Middleware: validateId
// Controller: taskController.updateTask


// TODO: DELETE /:id - Delete a task
// Route: DELETE /api/tasks/:id
// Middleware: validateId
// Controller: taskController.deleteTask


module.exports = router;
