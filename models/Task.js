/**
 * Lab 9: Task Model
 * CSC4035 Web Programming and Technologies
 *
 * This model handles data operations for tasks.
 * Uses in-memory storage (array) for simplicity.
 *
 * Complete all the TODO sections.
 */

const { v4: uuidv4 } = require('uuid');

// In-memory task storage
let tasks = [
    {
        id: '1',
        title: 'Complete Lab 9',
        description: 'Build a REST API for task management',
        status: 'in-progress',
        priority: 'high',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        title: 'Study for exam',
        description: 'Review all course materials',
        status: 'pending',
        priority: 'medium',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

/**
 * Get all tasks
 * @returns {Array} Array of all tasks
 */
function getAll() {
    // TODO: Return all tasks
    // YOUR CODE HERE
}

/**
 * Get a task by ID
 * @param {string} id - The task ID
 * @returns {Object|null} The task or null if not found
 */
function getById(id) {
    // TODO: Find and return task by ID
    // Return null if not found
    // Hint: Use Array.find()
    // YOUR CODE HERE
}

/**
 * Create a new task
 * @param {Object} data - Task data { title, description, status, priority }
 * @returns {Object} The created task with generated id and timestamps
 */
function create(data) {
    // TODO: Create a new task with:
    // - Generated UUID for id (use uuidv4())
    // - title, description from data
    // - status: default to 'pending' if not provided
    // - priority: default to 'medium' if not provided
    // - createdAt: current timestamp
    // - updatedAt: current timestamp
    // Add to tasks array and return the new task
    // YOUR CODE HERE
}

/**
 * Update a task by ID
 * @param {string} id - The task ID
 * @param {Object} data - Updated task data
 * @returns {Object|null} The updated task or null if not found
 */
function update(id, data) {
    // TODO: Find task by id
    // If not found, return null
    // Update only the fields provided in data (title, description, status, priority)
    // Update the updatedAt timestamp
    // Return the updated task
    // YOUR CODE HERE
}

/**
 * Delete a task by ID
 * @param {string} id - The task ID
 * @returns {boolean} True if deleted, false if not found
 */
function remove(id) {
    // TODO: Find task index by id
    // If not found, return false
    // Remove from array and return true
    // Hint: Use Array.findIndex() and Array.splice()
    // YOUR CODE HERE
}

/**
 * Filter tasks by status
 * @param {string} status - The status to filter by
 * @returns {Array} Filtered tasks
 */
function getByStatus(status) {
    // TODO: Return tasks filtered by status
    // Hint: Use Array.filter()
    // YOUR CODE HERE
}

/**
 * Search tasks by title or description
 * @param {string} query - The search query
 * @returns {Array} Matching tasks
 */
function search(query) {
    // TODO: Return tasks where title or description includes the query (case-insensitive)
    // Hint: Use Array.filter() and String.toLowerCase()
    // YOUR CODE HERE
}

/**
 * Reset tasks to initial state (for testing)
 */
function reset() {
    tasks = [
        {
            id: '1',
            title: 'Complete Lab 9',
            description: 'Build a REST API for task management',
            status: 'in-progress',
            priority: 'high',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '2',
            title: 'Study for exam',
            description: 'Review all course materials',
            status: 'pending',
            priority: 'medium',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    getByStatus,
    search,
    reset
};
