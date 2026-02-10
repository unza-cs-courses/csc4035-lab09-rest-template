/**
 * Lab 9: Task Controller
 * CSC4035 Web Programming and Technologies
 *
 * This controller handles HTTP request/response logic for tasks.
 * It uses the Task model for data operations.
 *
 * Complete all the TODO sections.
 */

const Task = require('../models/Task');

/**
 * Get all tasks
 * GET /api/tasks
 * Optional query params: ?status=pending&search=keyword
 *
 * Success response (200):
 * { success: true, count: N, data: [...] }
 */
function getAllTasks(req, res) {
    // TODO: Get all tasks from model
    // If status query param exists, filter by status
    // If search query param exists, search by keyword
    // Return success response with count and data
    // YOUR CODE HERE
}

/**
 * Get a single task by ID
 * GET /api/tasks/:id
 *
 * Success response (200):
 * { success: true, data: {...} }
 *
 * Not found response (404):
 * { success: false, error: "Task not found" }
 */
function getTask(req, res) {
    // TODO: Get task ID from req.params.id
    // Get task from model
    // If not found, return 404 with error message
    // If found, return success response with data
    // YOUR CODE HERE
}

/**
 * Create a new task
 * POST /api/tasks
 * Request body: { title, description?, status?, priority? }
 *
 * Success response (201):
 * { success: true, data: {...} }
 *
 * Validation error (400):
 * { success: false, error: "Title is required" }
 */
function createTask(req, res) {
    // TODO: Get task data from req.body
    // Validate: title is required
    // If validation fails, return 400 with error message
    // Create task using model
    // Return 201 with created task
    // YOUR CODE HERE
}

/**
 * Update a task
 * PUT /api/tasks/:id
 * Request body: { title?, description?, status?, priority? }
 *
 * Success response (200):
 * { success: true, data: {...} }
 *
 * Not found response (404):
 * { success: false, error: "Task not found" }
 */
function updateTask(req, res) {
    // TODO: Get task ID from req.params.id
    // Get update data from req.body
    // Update task using model
    // If not found, return 404 with error message
    // If found, return success response with updated data
    // YOUR CODE HERE
}

/**
 * Delete a task
 * DELETE /api/tasks/:id
 *
 * Success response (204): No content
 *
 * Not found response (404):
 * { success: false, error: "Task not found" }
 */
function deleteTask(req, res) {
    // TODO: Get task ID from req.params.id
    // Delete task using model
    // If not found, return 404 with error message
    // If deleted, return 204 (no content)
    // YOUR CODE HERE
}

module.exports = {
    getAllTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};
