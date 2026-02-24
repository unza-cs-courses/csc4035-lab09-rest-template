/**
 * Lab 9: REST API - Visible Test Suite
 * CSC4035 Web Programming and Technologies
 *
 * Run these tests locally with: npm test
 * Additional hidden tests will be used for final grading after the deadline.
 *
 * DO NOT MODIFY THIS FILE
 * Run with: npm test
 */

const http = require('http');

// Test counter
let passed = 0;
let failed = 0;

// Helper function to make HTTP requests
function makeRequest(options, body = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: data ? JSON.parse(data) : null
                    });
                } catch (e) {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: data
                    });
                }
            });
        });

        req.on('error', reject);
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error('Request timeout'));
        });

        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

function test(name, fn) {
    return fn()
        .then(() => {
            console.log(`✓ ${name}`);
            passed++;
        })
        .catch((e) => {
            console.log(`✗ ${name}`);
            console.log(`  Error: ${e.message}`);
            failed++;
        });
}

function assertEqual(actual, expected, message = '') {
    if (actual !== expected) {
        throw new Error(`Expected ${expected}, got ${actual}. ${message}`);
    }
}

function assertTrue(value, message = '') {
    if (!value) {
        throw new Error(`Expected truthy value. ${message}`);
    }
}

async function runTests() {
    console.log('\n========================================');
    console.log('Lab 9: REST API - Visible Tests');
    console.log('========================================\n');

    const baseOptions = {
        hostname: 'localhost',
        port: 3000,
        timeout: 5000
    };

    // Reset task model before tests
    const Task = require('../../models/Task');
    Task.reset();

    // Start the server
    console.log('Starting server...\n');
    const app = require('../../server');
    const server = app.listen(3000);

    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
        // API Health Check
        console.log('--- API Health Check ---');

        await test('GET /api/health returns healthy status', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/health', method: 'GET' });
            assertEqual(res.statusCode, 200);
            assertEqual(res.body.status, 'healthy');
        });

        // GET /api/tasks - Read All
        console.log('\n--- GET /api/tasks (Read All) ---');

        await test('GET /api/tasks returns task array', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/tasks', method: 'GET' });
            assertEqual(res.statusCode, 200);
            assertEqual(res.body.success, true);
            assertTrue(Array.isArray(res.body.data), 'data should be an array');
        });

        await test('GET /api/tasks returns count property', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/tasks', method: 'GET' });
            assertTrue(typeof res.body.count === 'number', 'count should be a number');
        });

        // GET /api/tasks/:id - Read One
        console.log('\n--- GET /api/tasks/:id (Read One) ---');

        await test('GET /api/tasks/1 returns specific task', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/tasks/1', method: 'GET' });
            assertEqual(res.statusCode, 200);
            assertEqual(res.body.success, true);
            assertEqual(res.body.data.id, '1');
        });

        await test('GET /api/tasks/999 returns 404 for non-existent task', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/tasks/999', method: 'GET' });
            assertEqual(res.statusCode, 404);
            assertEqual(res.body.success, false);
        });

        // POST /api/tasks - Create
        console.log('\n--- POST /api/tasks (Create) ---');

        await test('POST /api/tasks creates new task', async () => {
            const newTask = {
                title: 'Test Task',
                description: 'A test task',
                priority: 'high'
            };
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, newTask);
            assertEqual(res.statusCode, 201);
            assertEqual(res.body.success, true);
            assertEqual(res.body.data.title, 'Test Task');
            assertTrue(res.body.data.id, 'should have id');
        });

        await test('POST /api/tasks validates required title', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, { description: 'No title' });
            assertEqual(res.statusCode, 400);
            assertEqual(res.body.success, false);
        });

        await test('POST /api/tasks sets default status to pending', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, { title: 'Default Status Test' });
            assertEqual(res.statusCode, 201);
            assertEqual(res.body.data.status, 'pending');
        });

        // PUT /api/tasks/:id - Update
        console.log('\n--- PUT /api/tasks/:id (Update) ---');

        await test('PUT /api/tasks/1 updates existing task', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks/1',
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' }
            }, { status: 'completed' });
            assertEqual(res.statusCode, 200);
            assertEqual(res.body.success, true);
            assertEqual(res.body.data.status, 'completed');
        });

        await test('PUT /api/tasks/999 returns 404 for non-existent task', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks/999',
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' }
            }, { title: 'Updated' });
            assertEqual(res.statusCode, 404);
            assertEqual(res.body.success, false);
        });

        // DELETE /api/tasks/:id - Delete
        console.log('\n--- DELETE /api/tasks/:id (Delete) ---');

        await test('DELETE /api/tasks/2 deletes existing task', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks/2',
                method: 'DELETE'
            });
            assertEqual(res.statusCode, 204);
        });

        await test('DELETE /api/tasks/999 returns 404 for non-existent task', async () => {
            const res = await makeRequest({
                ...baseOptions,
                path: '/api/tasks/999',
                method: 'DELETE'
            });
            assertEqual(res.statusCode, 404);
        });

        // Verify deletion
        await test('Deleted task no longer exists', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/tasks/2', method: 'GET' });
            assertEqual(res.statusCode, 404);
        });

        // Error Handling
        console.log('\n--- Error Handling ---');

        await test('Undefined route returns 404', async () => {
            const res = await makeRequest({ ...baseOptions, path: '/api/undefined', method: 'GET' });
            assertEqual(res.statusCode, 404);
        });

    } finally {
        // Close the server
        server.close();
    }

    // Summary
    console.log('\n========================================');
    console.log(`Results: ${passed} passed, ${failed} failed`);
    console.log(`Score: ${Math.round((passed / (passed + failed)) * 100)}%`);
    console.log('========================================\n');

    console.log('Note: This is your visible test score (40% of final grade).');
    console.log('Make sure all tests pass before pushing to GitHub.\n');

    if (failed > 0) {
        process.exit(1);
    }
}

runTests().catch(err => {
    console.error('Test runner error:', err);
    process.exit(1);
});
