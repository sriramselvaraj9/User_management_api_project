@echo off
REM User Management API - Testing Examples (Windows)
REM These are example curl commands to test all API endpoints

setlocal enabledelayedexpansion

echo ========================================
echo Creating Test Users...
echo ========================================

REM Create User 1
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Alice Johnson\", \"email\": \"alice@example.com\", \"age\": 28, \"phone\": \"555-0101\" }"

REM Create User 2
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Bob Smith\", \"email\": \"bob@example.com\", \"age\": 35, \"phone\": \"555-0102\" }"

REM Create User 3
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Charlie Brown\", \"email\": \"charlie@example.com\", \"age\": 32, \"phone\": \"555-0103\" }"

echo.
echo ========================================
echo Getting all users...
echo ========================================
curl http://localhost:3000/users

echo.
echo ========================================
echo Searching for "Alice"...
echo ========================================
curl "http://localhost:3000/users?search=Alice"

echo.
echo ========================================
echo Searching for "bob@example.com"...
echo ========================================
curl "http://localhost:3000/users?search=bob@example.com"

echo.
echo ========================================
echo Sorting by name (ascending)...
echo ========================================
curl "http://localhost:3000/users?sort=name&order=asc"

echo.
echo ========================================
echo Sorting by name (descending)...
echo ========================================
curl "http://localhost:3000/users?sort=name&order=desc"

echo.
echo ========================================
echo ERROR CASES TEST
echo ========================================

echo.
echo Testing: Missing required email field...
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Test User\", \"age\": 25 }"

echo.
echo Testing: Invalid email format...
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Test User\", \"email\": \"not-an-email\", \"age\": 25 }"

echo.
echo Testing: Invalid age...
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Test User\", \"email\": \"test@example.com\", \"age\": 200 }"

echo.
echo Testing: Non-existent user...
curl http://localhost:3000/users/invalid-id-12345

echo.
echo ========================================
echo Testing complete!
echo ========================================
pause
