# User Management REST API

A Node.js Express-based REST API for managing users with JSON file storage.

## Features

✅ **Complete CRUD Operations** - Create, Read, Update, Delete users  
✅ **Search & Filter** - Search users by name or email  
✅ **Sorting** - Sort users by name in ascending/descending order  
✅ **Data Validation** - Input validation for all endpoints  
✅ **Error Handling** - Comprehensive error handling and responses  
✅ **JSON File Storage** - Persistent storage using JSON files  
✅ **Unique IDs** - Auto-generated UUIDs for each user  
✅ **Timestamps** - Track creation and update times  

---

## Project Structure

```
.
├── server.js                 # Entry point
├── src/
│   ├── app.js               # Express app setup
│   ├── routes/
│   │   └── users.js         # User routes
│   ├── controllers/
│   │   └── userController.js # Route handlers
│   ├── services/
│   │   └── userService.js   # Business logic
│   ├── middleware/
│   │   ├── validation.js    # Request validation
│   │   └── errorHandler.js  # Error handling
│   └── data/
│       └── users.json       # User data storage
├── tests/
│   └── users.test.js        # Integration tests
├── package.json
└── README.md
```

---

## Installation

1. **Clone or navigate to the project:**
   ```bash
   cd BuyerForesight_BN
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

   Server runs on `http://localhost:3000`

4. **For development (with auto-reload):**
   ```bash
   npm run dev
   ```

---

## API Endpoints

### 1. **GET /users** - List All Users
List all users with optional filtering and sorting.

**Query Parameters:**
- `search` (optional) - Search by name or email
- `sort` (optional) - Sort field ('name')
- `order` (optional) - Sort order ('asc' or 'desc', default: 'asc')

**Example Requests:**
```bash
# Get all users
GET /users

# Search users
GET /users?search=john

# Sort by name
GET /users?sort=name&order=asc

# Combine search and sort
GET /users?search=gmail&sort=name&order=desc
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30,
      "phone": "1234567890",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. **GET /users/:id** - Get User by ID
Retrieve a specific user by their ID.

**Example Request:**
```bash
GET /users/550e8400-e29b-41d4-a716-446655440000
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "1234567890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "User not found"
}
```

---

### 3. **POST /users** - Create a New User
Create a new user in the system.

**Required Fields:**
- `name` (string, non-empty)
- `email` (string, valid email format)
- `age` (number, 0-150)

**Optional Fields:**
- `phone` (string)

**Example Request:**
```bash
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "phone": "1234567890"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "1234567890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid email format"
}
```

**Error Response (409 Conflict):**
```json
{
  "success": false,
  "error": "Email already exists"
}
```

---

### 4. **PUT /users/:id** - Update a User
Update an existing user. All fields are optional.

**Optional Fields to Update:**
- `name` (string)
- `email` (string)
- `age` (number)
- `phone` (string)

**Example Request:**
```bash
PUT /users/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "name": "Jane Doe",
  "age": 31
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Jane Doe",
    "email": "john@example.com",
    "age": 31,
    "phone": "1234567890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "User not found"
}
```

---

### 5. **DELETE /users/:id** - Delete a User
Delete a user from the system.

**Example Request:**
```bash
DELETE /users/550e8400-e29b-41d4-a716-446655440000
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "User not found"
}
```

---

## Testing

Run the test suite:
```bash
npm test
```

The test suite includes:
- ✅ Creating users with valid/invalid data
- ✅ Retrieving users individually and in lists
- ✅ Filtering and sorting users
- ✅ Updating user information
- ✅ Deleting users
- ✅ Validation error handling
- ✅ Duplicate email detection

---

## Validation Rules

### User Creation & Update
| Field | Type | Constraints |
|-------|------|-------------|
| name | string | Required, non-empty |
| email | string | Required, valid email format, unique |
| age | number | Required, 0-150 |
| phone | string | Optional |

---

## Error Codes

| Status | Meaning |
|--------|---------|
| 200 | OK - Successful request |
| 201 | Created - User successfully created |
| 400 | Bad Request - Validation error |
| 404 | Not Found - User not found |
| 409 | Conflict - Email already exists |
| 500 | Internal Server Error |

---

## cURL Examples

```bash
# Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}'

# Get all users
curl http://localhost:3000/users

# Search users
curl "http://localhost:3000/users?search=john"

# Get specific user
curl http://localhost:3000/users/{id}

# Update user
curl -X PUT http://localhost:3000/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'

# Delete user
curl -X DELETE http://localhost:3000/users/{id}
```

---

## What's Working ✅

- [x] GET /users with search and sorting filters
- [x] GET /users/:id to retrieve individual users
- [x] POST /users to create new users
- [x] PUT /users/:id to update existing users
- [x] DELETE /users/:id to remove users
- [x] Input validation for all endpoints
- [x] Duplicate email detection
- [x] JSON file persistence
- [x] UUID generation for user IDs
- [x] Timestamps for created/updated dates
- [x] Comprehensive error handling
- [x] Integration tests covering all endpoints

---

## Future Enhancements

- Add authentication/authorization
- Implement pagination
- Add database support (MongoDB, PostgreSQL)
- Add request rate limiting
- Add API documentation with Swagger/OpenAPI
- Add logging system
- Add caching layer

---

## License

ISC
