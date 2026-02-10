/**
 * Lab 9: Validation Middleware
 * CSC4035 Web Programming and Technologies
 *
 * Middleware functions to validate request data.
 *
 * Complete all the TODO sections.
 */

// Valid status values for tasks
const VALID_STATUSES = ['pending', 'in-progress', 'completed'];

// Valid priority values for tasks
const VALID_PRIORITIES = ['low', 'medium', 'high'];

/**
 * Validate task data in request body
 * Used for POST /api/tasks
 *
 * Validates:
 * - title: required, must be a non-empty string
 * - description: optional, must be a string if provided
 * - status: optional, must be one of VALID_STATUSES if provided
 * - priority: optional, must be one of VALID_PRIORITIES if provided
 *
 * On validation error, return 400:
 * { success: false, error: "Error message" }
 */
function validateTask(req, res, next) {
    const { title, description, status, priority } = req.body;

    // TODO: Validate title (required, non-empty string)
    // YOUR CODE HERE


    // TODO: Validate description (optional, must be string if provided)
    // YOUR CODE HERE


    // TODO: Validate status (optional, must be in VALID_STATUSES if provided)
    // YOUR CODE HERE


    // TODO: Validate priority (optional, must be in VALID_PRIORITIES if provided)
    // YOUR CODE HERE


    // If all validations pass, continue to next middleware
    next();
}

/**
 * Validate ID parameter
 * Used for routes with :id parameter
 *
 * Validates:
 * - id: must exist and be a non-empty string
 *
 * On validation error, return 400:
 * { success: false, error: "Invalid task ID" }
 */
function validateId(req, res, next) {
    const { id } = req.params;

    // TODO: Validate id parameter
    // YOUR CODE HERE


    next();
}

/**
 * Validate task update data in request body
 * Used for PUT /api/tasks/:id
 *
 * Validates:
 * - At least one field must be provided
 * - All provided fields must be valid
 */
function validateTaskUpdate(req, res, next) {
    const { title, description, status, priority } = req.body;

    // TODO: Check that at least one field is provided
    // YOUR CODE HERE


    // TODO: Validate each provided field
    // YOUR CODE HERE


    next();
}

module.exports = {
    validateTask,
    validateId,
    validateTaskUpdate,
    VALID_STATUSES,
    VALID_PRIORITIES
};
