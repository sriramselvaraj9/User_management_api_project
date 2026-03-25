# Quick Start Guide

## Installation & Running

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You should see:
```
✓ Server running on http://localhost:3000
✓ Press Ctrl+C to stop
```

### Step 3: Test an Endpoint

**Create a user:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 28,
    "phone": "555-1234"
  }'
```

**Get all users:**
```bash
curl http://localhost:3000/users
```

**Search users:**
```bash
curl "http://localhost:3000/users?search=alice"
```

---

## Running Tests

```bash
npm test
```

All tests will run and show results.

---

## Project Features

### ✅ What This API Does

1. **Manages Users** - Create, read, update, delete user records
2. **Filters Data** - Search users by name or email
3. **Sorts Results** - Order users alphabetically
4. **Validates Input** - Ensures data is correct before saving
5. **Stores Data** - Keeps users in a JSON file that persists between restarts
6. **Detects Duplicates** - Prevents two users with the same email

### 📁 File Structure

```
BuyerForesight_BN/
├── server.js                     # Start the server
├── package.json                  # Dependencies
├── README.md                     # Full API documentation
├── jest.config.js               # Test configuration
├── src/
│   ├── app.js                   # Express configuration
│   ├── routes/users.js          # API endpoints
│   ├── controllers/userController.js  # Request handlers
│   ├── services/userService.js       # Data logic
│   ├── middleware/
│   │   ├── validation.js        # Input checking
│   │   └── errorHandler.js      # Error handling
│   └── data/users.json          # User database
└── tests/
    └── users.test.js            # Test suite
```

---

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users (with search & sort) |
| GET | `/users/:id` | Get one user |
| POST | `/users` | Create new user |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

---

## Example Workflows

### Creating and Listing Users

```bash
# Create user 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Smith","email":"john@example.com","age":30}'

# Create user 2
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","age":25}'

# List all users
curl http://localhost:3000/users

# Search for "john"
curl "http://localhost:3000/users?search=john"

# Sort by name (ascending)
curl "http://localhost:3000/users?sort=name&order=asc"
```

### Updating a User

```bash
# First, get users to find the ID
curl http://localhost:3000/users

# Update user (replace USER_ID with actual ID)
curl -X PUT http://localhost:3000/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"age":31}'
```

### Deleting a User

```bash
# Delete user
curl -X DELETE http://localhost:3000/users/USER_ID
```

---

## Troubleshooting

**Port already in use?**
```bash
# Use a different port
PORT=3001 npm start
```

**Dependencies not installing?**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Tests failing?**
```bash
# Make sure server is not running
npm test
```

---

## Development Mode (Auto-reload)

For automatic server restart on file changes:
```bash
npm run dev
```

This uses `nodemon` to watch for changes.

---

## Need More Help?

See [README.md](./README.md) for:
- Complete API documentation
- Validation rules
- Error codes
- cURL examples
- Response examples

Happy coding! 🚀
