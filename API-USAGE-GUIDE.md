# API Usage Guide

## Getting Started

Before testing the API, make sure it's running:

```bash
npm start
```

You should see:
```
✓ Server running on http://localhost:3000
✓ Press Ctrl+C to stop
```

---

## Testing Tools

You can test the API using:

1. **cURL** (command line)
2. **Postman** (GUI)
3. **Browser** (for GET requests only)
4. **VS Code REST Client** extension

This guide uses cURL examples.

---

## Complete Example Workflow

### Step 1: Create Your First User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "123-456-7890"
  }'
```

**Success Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "123-456-7890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Save the ID** for use in next steps. In this example: `550e8400-e29b-41d4-a716-446655440000`

---

### Step 2: Create Another User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "age": 28,
    "phone": "987-654-3210"
  }'
```

Save this user's ID as well.

---

### Step 3: List All Users

```bash
curl http://localhost:3000/users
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
      "phone": "123-456-7890",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Jane Smith",
      "email": "jane.smith@example.com",
      "age": 28,
      "phone": "987-654-3210",
      "createdAt": "2024-01-15T10:35:00.000Z",
      "updatedAt": "2024-01-15T10:35:00.000Z"
    }
  ]
}
```

---

### Step 4: Search Users

Search for users by name or email:

```bash
# Search by name
curl "http://localhost:3000/users?search=john"

# Search by email
curl "http://localhost:3000/users?search=jane.smith"
```

**Response Example:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30,
      "phone": "123-456-7890",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### Step 5: Sort Users

Sort users by name in ascending or descending order:

```bash
# Sort ascending (A-Z)
curl "http://localhost:3000/users?sort=name&order=asc"

# Sort descending (Z-A)
curl "http://localhost:3000/users?sort=name&order=desc"
```

---

### Step 6: Combine Search and Sort

```bash
curl "http://localhost:3000/users?search=example&sort=name&order=asc"
```

---

### Step 7: Get a Specific User

Replace `USER_ID` with the ID from Step 1:

```bash
curl http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "123-456-7890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Step 8: Update a User

Update John's age to 31:

```bash
curl -X PUT http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "age": 31
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 31,
    "phone": "123-456-7890",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:40:00.000Z"
  }
}
```

Note: `updatedAt` timestamp changed to reflect the update.

---

### Step 9: Update Multiple Fields

```bash
curl -X PUT http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated Doe",
    "phone": "999-888-7777"
  }'
```

---

### Step 10: Delete a User

```bash
curl -X DELETE http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440001
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Validation Examples

### Missing Required Fields

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing required fields: name, email, age"
}
```

---

### Invalid Email Format

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "not-an-email",
    "age": 30
  }'
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Invalid email format"
}
```

---

### Invalid Age

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 500
  }'
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Age must be a number between 0 and 150"
}
```

---

### Duplicate Email

First, create a user:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "User One",
    "email": "user@example.com",
    "age": 25
  }'
```

Then try to create another with same email:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "User Two",
    "email": "user@example.com",
    "age": 30
  }'
```

**Error Response (409):**
```json
{
  "success": false,
  "error": "Email already exists"
}
```

---

### User Not Found

```bash
curl http://localhost:3000/users/invalid-id-that-doesnt-exist
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "User not found"
}
```

---

## Using Test Scripts

### Windows Users

Run the batch file with test commands:

```bash
test-api.bat
```

### Mac/Linux Users

Run the shell script:

```bash
bash test-api.sh
```

---

## Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new request
3. Set Method: POST
4. URL: `http://localhost:3000/users`
5. Go to "Body" tab
6. Select "raw" and "JSON"
7. Paste:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "age": 30,
     "phone": "123-456-7890"
   }
   ```
8. Click "Send"

---

## Data Persistence

All users are saved to `src/data/users.json`. You can:

- Stop the server (`Ctrl+C`)
- Restart the server (`npm start`)
- Your users will still be there!

---

## Troubleshooting

### Port Already in Use

```bash
PORT=3001 npm start
```

Then use `http://localhost:3001` instead.

### cURL Not Found

On Windows, update Windows or download Git Bash for cURL.

### Server Won't Start

Check logs for errors. Make sure port 3000 is available.

---

## Quick Reference

| Action | Command |
|--------|---------|
| List all | `curl http://localhost:3000/users` |
| Search | `curl "http://localhost:3000/users?search=john"` |
| Sort | `curl "http://localhost:3000/users?sort=name&order=asc"` |
| Get one | `curl http://localhost:3000/users/{id}` |
| Create | `curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{...}'` |
| Update | `curl -X PUT http://localhost:3000/users/{id} -H "Content-Type: application/json" -d '{...}'` |
| Delete | `curl -X DELETE http://localhost:3000/users/{id}` |

---

## Need More Help?

See other documentation files:
- **README.md** - Full API reference
- **QUICKSTART.md** - Quick start guide
- **IMPLEMENTATION.md** - Implementation details

Happy testing! 🚀
