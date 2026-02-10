/**
 * Lab 9: REST API
 * CSC4035 Web Programming and Technologies
 *
 * Main server file - integrates all components.
 * Run with: npm start
 * Test with: npm test
 */

const express = require('express');
const path = require('path');

// Import routes
const taskRoutes = require('./routes/tasks');

// Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// Middleware Setup
// ============================================

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Request logging (development)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// ============================================
// Routes
// ============================================

// Root route - API information
app.get('/', (req, res) => {
    res.json({
        name: 'Lab 9: REST API',
        version: '1.0.0',
        description: 'Task Management REST API',
        endpoints: {
            tasks: '/api/tasks'
        }
    });
});

// API health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

// TODO: Mount task routes at /api/tasks
// Hint: Use app.use('/api/tasks', taskRoutes)


// ============================================
// Error Handling
// ============================================

// TODO: Add 404 handler for undefined routes
// Hint: Use the notFound middleware from ./middleware/errorHandler


// TODO: Add global error handler
// Hint: Use the errorHandler middleware from ./middleware/errorHandler


// ============================================
// Server Start
// ============================================

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Task API running on http://localhost:${PORT}`);
        console.log('Press Ctrl+C to stop');
    });
}

module.exports = app;
