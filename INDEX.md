# 🚀 User Management REST API

A full-featured REST API for managing users with a beautiful admin dashboard, built with Node.js and Express.

[![Tests Passing](https://img.shields.io/badge/tests-passing-brightgreen)]()
[![Node Version](https://img.shields.io/badge/node-18%2B-brightgreen)]()
[![License](https://img.shields.io/badge/license-ISC-blue)]()

---

## ✨ Features

### 🔌 API Endpoints
- ✅ **GET /users** - List all users with search & sort
- ✅ **GET /users/:id** - Get single user
- ✅ **POST /users** - Create new user
- ✅ **PUT /users/:id** - Update user
- ✅ **DELETE /users/:id** - Delete user

### 🎨 Beautiful UI Dashboard
- 📊 Real-time statistics (total users, average age)
- 🔍 Search functionality (by name or email)
- 📈 Sort users alphabetically (A-Z or Z-A)
- ✏️ Quick edit button for each user
- 🗑️ Delete with confirmation
- 📱 Responsive design (desktop & mobile)
- ✨ Modern gradient UI with smooth animations

### 💾 Data Management
- 📁 JSON file storage (persistent)
- 🆔 Auto-generated UUIDs
- ⏰ Creation & update timestamps
- ✔️ Input validation
- 🚫 Duplicate email detection

### 🧪 Testing
- 30+ comprehensive test cases
- Jest + Supertest
- All endpoints covered
- Error case testing

---

## 🚀 Quick Start

### 1. **Install Dependencies**
```bash
npm install
```

### 2. **Start Server**
```bash
npm start
```

### 3. **Open in Browser**
```
http://localhost:3000
```

### 4. **Run Tests** (optional)
```bash
npm test
```

---

## 📸 Screenshots

### Admin Dashboard
The beautiful UI shows:
- Create user form
- Update user form
- Real-time user list with statistics
- Search and sort controls

---

## 🌐 Deployment

### Deploy in 5 Minutes

**Render.com (Easiest - Recommended)**
1. Push code to GitHub
2. Go to https://render.com
3. Connect GitHub repository
4. Done! Your API is live in 2-3 minutes

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions for multiple platforms.

**Public URL Example:**
```
✅ https://buyer-foresight-api.onrender.com
```

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Full API reference with examples |
| [QUICKSTART.md](./QUICKSTART.md) | Quick start for beginners |
| [API-USAGE-GUIDE.md](./API-USAGE-GUIDE.md) | Detailed API usage examples |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Cloud deployment guide |
| [SUBMISSION.md](./SUBMISSION.md) | Testing & submission checklist |
| [IMPLEMENTATION.md](./IMPLEMENTATION.md) | Technical implementation details |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | Node.js 18+ |
| **Framework** | Express.js 4 |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Database** | JSON file (src/data/users.json) |
| **Testing** | Jest + Supertest |
| **Deployment** | Docker, Render, Railway, etc. |

---

## 📁 Project Structure

```
.
├── 📄 server.js                    # Entry point
├── 📄 package.json                 # Dependencies
├── 📄 Dockerfile                   # Docker config
├── 📁 src/
│   ├── 📄 app.js                  # Express setup
│   ├── 📁 routes/                 # API routes
│   ├── 📁 controllers/            # Request handlers
│   ├── 📁 services/               # Business logic
│   ├── 📁 middleware/             # Validation & error handling
│   └── 📁 data/                   # JSON database
├── 📁 public/
│   └── 📄 index.html              # Admin UI dashboard
├── 📁 tests/
│   └── 📄 users.test.js           # Test suite (30+ tests)
└── 📁 docs/
    ├── 📄 README.md               # Full documentation
    ├── 📄 DEPLOYMENT.md           # Deployment guide
    └── 📄 SUBMISSION.md           # Submission guide
```

---

## 🎯 API Examples

### Create User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "phone": "555-0123"
  }'
```

### List All Users
```bash
curl http://localhost:3000/users
```

### Search Users
```bash
curl "http://localhost:3000/users?search=john"
```

### Sort Users
```bash
curl "http://localhost:3000/users?sort=name&order=asc"
```

### Get Single User
```bash
curl http://localhost:3000/users/{user-id}
```

### Update User
```bash
curl -X PUT http://localhost:3000/users/{user-id} \
  -H "Content-Type: application/json" \
  -d '{"age": 31}'
```

### Delete User
```bash
curl -X DELETE http://localhost:3000/users/{user-id}
```

---

## ✅ Validation Rules

| Field | Type | Rules |
|-------|------|-------|
| name | string | Required, non-empty |
| email | string | Required, valid email, unique |
| age | number | Required, 0-150 |
| phone | string | Optional |

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:coverage
```

### Test Results Example
```
PASS  tests/users.test.js
  ✓ GET / - health check
  ✓ POST /users - create user
  ✓ GET /users - list all
  ✓ GET /users/:id - get single
  ✓ PUT /users/:id - update
  ✓ DELETE /users/:id - delete
  
Test Suites: 1 passed, 1 total
Tests: 30 passed, 30 total
```

---

## 🐳 Docker Support

### Build Docker Image
```bash
npm run docker:build
```

### Run Docker Container
```bash
npm run docker:run
```

### Using Docker Compose
```bash
npm run docker:compose
```

---

## 📋 Environment Variables

Create `.env` file:
```
NODE_ENV=development
PORT=3000
LOG_LEVEL=debug
```

See `.env.example` for template.

---

## 🚀 Available Scripts

```bash
npm start            # Start production server
npm run dev          # Start with auto-reload (nodemon)
npm test             # Run test suite
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
npm run docker:build # Build Docker image
npm run docker:run   # Run Docker container
npm run docker:compose # Start with Docker Compose
```

---

## 🌐 Live Demo

### Deployed URL
```
https://buyer-foresight-api.onrender.com
```

### Features to Try
1. Open the URL in browser
2. Use the admin dashboard to create users
3. Search by name or email
4. Sort alphabetically
5. Update or delete users

---

## 🔄 Continuous Integration

### GitHub Actions
Tests run automatically on every push:
- All 30+ tests pass
- Coverage maintained
- Deployment triggered on main branch

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
PORT=3001 npm start
```

### Dependencies Issue
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tests Failing
- Ensure server is not running
- Check all dependencies installed: `npm install`
- Run `npm test` again

### API Not Responding
- Verify server is running: `npm start`
- Check localhost:3000 in browser
- Look for errors in terminal

---

## 📚 Learning Resources

This project demonstrates:
- REST API design principles
- Express.js server setup
- MVC architecture
- Input validation & error handling
- Async/await & Promises
- JSON file handling
- Unit & integration testing
- Docker containerization
- Cloud deployment
- Frontend JavaScript
- HTML/CSS responsive design

---

## 📝 License

ISC

---

## 🎓 Assignment Requirements

✅ **Endpoints:**
- [x] GET /users with search & sort
- [x] GET /users/:id
- [x] POST /users
- [x] PUT /users/:id
- [x] DELETE /users/:id

✅ **Data Storage:**
- [x] JSON file (persistent)

✅ **Tech Stack:**
- [x] Node.js with Express

✅ **Bonus Features:**
- [x] Beautiful admin UI
- [x] Comprehensive tests
- [x] Docker support
- [x] Cloud deployment ready

---

## 🚀 Next Steps

1. **Run Locally:** `npm start` then open `http://localhost:3000`
2. **Test:** Run `npm test` to verify all features work
3. **Deploy:** Follow [DEPLOYMENT.md](./DEPLOYMENT.md) for public link
4. **Submit:** Share your public URL with reviewer

---

## 📞 Support

- 📖 Check [README.md](./README.md) for full API documentation
- 🚀 See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- ✅ Review [SUBMISSION.md](./SUBMISSION.md) for submission checklist
- 🧪 Look at [tests/users.test.js](./tests/users.test.js) for API examples

---

## 🎉 Ready to Go!

Your API is production-ready. Deploy now and share the link! 🚀

```
✅ https://your-deployed-url.com
```

Happy coding! 💻
