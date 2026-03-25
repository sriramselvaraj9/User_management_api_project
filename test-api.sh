#!/bin/bash

# User Management API - Testing Examples
# These are example curl commands to test all API endpoints
# Copy and paste these into your terminal to test the API

# ==============================================
# 1. CREATE USERS
# ==============================================

echo "Creating Test Users..."

# Create User 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 28,
    "phone": "555-0101"
  }'

# Create User 2
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Smith",
    "email": "bob@example.com",
    "age": 35,
    "phone": "555-0102"
  }'

# Create User 3
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Charlie Brown",
    "email": "charlie@example.com",
    "age": 32,
    "phone": "555-0103"
  }'

# ==============================================
# 2. LIST ALL USERS
# ==============================================

echo -e "\n\nGetting all users..."
curl http://localhost:3000/users

# ==============================================
# 3. SEARCH USERS
# ==============================================

echo -e "\n\nSearching for 'Alice'..."
curl "http://localhost:3000/users?search=Alice"

echo -e "\n\nSearching for 'bob@example.com'..."
curl "http://localhost:3000/users?search=bob@example.com"

# ==============================================
# 4. SORT USERS
# ==============================================

echo -e "\n\nSorting by name (ascending)..."
curl "http://localhost:3000/users?sort=name&order=asc"

echo -e "\n\nSorting by name (descending)..."
curl "http://localhost:3000/users?sort=name&order=desc"

# ==============================================
# 5. SEARCH AND SORT COMBINED
# ==============================================

echo -e "\n\nSearch 'example' and sort by name..."
curl "http://localhost:3000/users?search=example&sort=name&order=asc"

# ==============================================
# 6. GET SPECIFIC USER (replace ID)
# ==============================================

# First get all users to copy an ID
echo -e "\n\nGetting list of users (copy ID from response)..."
curl http://localhost:3000/users

# Then use the ID to get specific user
# Example: curl http://localhost:3000/users/550e8400-e29b-41d4-a716-446655440000
echo -e "\n\nTo get a specific user, run:"
echo 'curl http://localhost:3000/users/{USER_ID}'

# ==============================================
# 7. UPDATE USER
# ==============================================

# Copy a user ID from the list, then run:
echo -e "\n\nTo update a user, run:"
echo 'curl -X PUT http://localhost:3000/users/{USER_ID} \'
echo '  -H "Content-Type: application/json" \'
echo '  -d '"'"'{"age":30, "phone":"555-9999"}'"'"''

# ==============================================
# 8. DELETE USER
# ==============================================

# Copy a user ID from the list, then run:
echo -e "\n\nTo delete a user, run:"
echo 'curl -X DELETE http://localhost:3000/users/{USER_ID}'

# ==============================================
# 9. ERROR CASES
# ==============================================

echo -e "\n\n=== TESTING ERROR CASES ==="

# Missing required field
echo -e "\n\nTesting: Create user with missing email..."
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "age": 25
  }'

# Invalid email
echo -e "\n\nTesting: Create user with invalid email..."
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "not-an-email",
    "age": 25
  }'

# Invalid age
echo -e "\n\nTesting: Create user with invalid age..."
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "age": 200
  }'

# Duplicate email
echo -e "\n\nTesting: Create duplicate email..."
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Duplicate",
    "email": "alice@example.com",
    "age": 25
  }'

# Non-existent user ID
echo -e "\n\nTesting: Get non-existent user..."
curl http://localhost:3000/users/invalid-id-12345

echo -e "\n\nDone!"
