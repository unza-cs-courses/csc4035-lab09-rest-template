# Lab 9: Building a Complete REST API

**Course:** CSC4035 Web Programming and Technologies
**Estimated Time:** 2.5-3 hours
**Weight:** 1% of final grade

---

## Purpose

This lab guides you through building a complete RESTful API for a task management application. You will implement all CRUD operations, apply proper REST conventions, validate input, and handle errors appropriately. This lab directly supports your final project requirements.

---

## Learning Outcomes

By completing this lab, you will be able to:

1. Design RESTful endpoints following naming conventions
2. Implement all CRUD operations (Create, Read, Update, Delete)
3. Validate request data and return appropriate errors
4. Use appropriate HTTP status codes
5. Organize API code with controllers and models (MVC pattern)

---

## Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Run tests:
   ```bash
   npm test
   ```

---

## Project Structure

```
csc4035-lab09-rest-template/
├── server.js                 # Main Express application
├── models/
│   └── Task.js              # Task data model
├── controllers/
│   └── taskController.js    # Request handlers
├── routes/
│   └── tasks.js             # Route definitions
├── middleware/
│   ├── validation.js        # Request validation
│   └── errorHandler.js      # Error handling
└── tests/
    └── visible/
        └── tests.js         # Automated tests
```

---

## API Endpoints

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | `/api/tasks` | Get all tasks | 200 |
| GET | `/api/tasks/:id` | Get single task | 200/404 |
| POST | `/api/tasks` | Create task | 201/400 |
| PUT | `/api/tasks/:id` | Update task | 200/404 |
| DELETE | `/api/tasks/:id` | Delete task | 204/404 |

---

## Tasks

### Task 1: Task Model (20 minutes)

Complete `models/Task.js`:
- `getAll()` - Return all tasks
- `getById(id)` - Find task by ID
- `create(data)` - Create new task with UUID
- `update(id, data)` - Update existing task
- `remove(id)` - Delete task by ID

### Task 2: Task Controller (30 minutes)

Complete `controllers/taskController.js`:
- `getAllTasks` - Handle GET /api/tasks
- `getTask` - Handle GET /api/tasks/:id
- `createTask` - Handle POST /api/tasks
- `updateTask` - Handle PUT /api/tasks/:id
- `deleteTask` - Handle DELETE /api/tasks/:id

### Task 3: Validation Middleware (20 minutes)

Complete `middleware/validation.js`:
- `validateTask` - Validate task creation data
- `validateId` - Validate ID parameter
- Check for valid status and priority values

### Task 4: Task Routes (20 minutes)

Complete `routes/tasks.js`:
- Wire up all routes to controller functions
- Apply validation middleware

### Task 5: Server Integration (10 minutes)

Update `server.js`:
- Mount task routes at /api/tasks
- Add error handling middleware

---

## Response Format

### Success Response

```json
{
    "success": true,
    "data": { ... }
}
```

### Success Response (List)

```json
{
    "success": true,
    "count": 5,
    "data": [ ... ]
}
```

### Error Response

```json
{
    "success": false,
    "error": "Error message here"
}
```

---

## Task Object Schema

```json
{
    "id": "uuid-string",
    "title": "Task title",
    "description": "Task description",
    "status": "pending | in-progress | completed",
    "priority": "low | medium | high",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal error |

---

## Testing Endpoints

```bash
# Get all tasks
curl http://localhost:3000/api/tasks

# Get single task
curl http://localhost:3000/api/tasks/1

# Create task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "New Task", "description": "Description", "priority": "high"}'

# Update task
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'

# Delete task
curl -X DELETE http://localhost:3000/api/tasks/1
```

---

## Grading

| Component | Weight |
|-----------|--------|
| Visible Tests | 40% |
| Hidden Tests | 30% |
| Code Quality | 20% |
| Academic Integrity | -10% if flagged |

### Visible Tests

Tests in `tests/visible/tests.js` cover:
- CRUD operations
- Response format
- Status codes
- Basic validation

### Hidden Tests

Additional tests after deadline cover:
- Edge cases
- Advanced validation
- Error handling
- Code organization

---

## Submission

1. Complete all files in `models/`, `controllers/`, `routes/`, `middleware/`
2. Update `server.js` to wire everything together
3. Ensure `npm test` passes
4. Commit and push your changes

```bash
git add .
git commit -m "Complete Lab 9"
git push
```

---

## Tips

- Start with the Model, then Controller, then Routes
- Use `console.log()` to debug request data
- Test each endpoint with curl before moving to the next
- Use proper HTTP methods: GET for reading, POST for creating, PUT for updating, DELETE for removing
- Always return appropriate status codes
- Don't forget to handle the "not found" case

---

## Resources

- [Express Routing](https://expressjs.com/en/guide/routing.html)
- [REST API Design](https://restfulapi.net/)
- [HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [UUID Package](https://www.npmjs.com/package/uuid)

---

## Academic Integrity

- **Allowed:** Express and REST API documentation
- **Allowed:** Discussing API design with classmates
- **NOT Allowed:** Copying controller/model code from others
- **NOT Allowed:** Using database ORMs (use in-memory storage)
- **NOT Allowed:** Using AI to generate solutions

All submissions are checked with plagiarism detection tools.
