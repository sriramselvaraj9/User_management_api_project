# 🚀 Deployment Guide

Deploy your User Management API to the cloud for free!

---

## 📋 Quick Start (Local)

### Run Locally

```bash
# Install dependencies
npm install

# Start server
npm start
```

Then open: **http://localhost:3000**

---

## ☁️ Cloud Deployment Options

### Option 1: **Render** (✅ Recommended - Most Beginner Friendly)

[Render.com](https://render.com) is the easiest option - completely free tier with no credit card required.

#### Steps:

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/user-management-api.git
   git push -u origin main
   ```

2. **Go to [render.com](https://render.com) and:**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Fill in details:
     - **Name:** `user-management-api`
     - **Runtime:** `Node`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
   - Click "Create Web Service"

3. **Your API will be live at:**
   ```
   https://user-management-api.onrender.com
   ```

✅ **Pros:** Free, easy, auto-deploys on git push  
❌ **Cons:** Free tier sleeps after inactivity

---

### Option 2: **Heroku** (Free tier ended, but still possible)

If you have a credit card:

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create user-management-api

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

Your URL: `https://user-management-api.herokuapp.com`

---

### Option 3: **Railway.app** (Free credits)

[Railway.app](https://railway.app) gives free credits upon signup.

1. Push code to GitHub
2. Go to railway.app
3. Link GitHub repository
4. Select `package.json`
5. Deploy!

Your URL: `https://user-management-api.up.railway.app`

---

### Option 4: **Replit** (Instant Deployment)

[Replit.com](https://replit.com) is fastest for quick testing - no git needed!

1. Go to [replit.com](https://replit.com)
2. Click "Create"
3. Choose "Node.js"
4. Drag and drop your files (or clone from GitHub)
5. Click "Run"
6. Share the link!

Your URL: `https://YOUR_REPLIT_NAME.replit.dev`

---

### Option 5: **Azure App Service** (Free tier available)

```bash
# Install Azure CLI
npm install -g @azure/cli

# Login
az login

# Create resource group
az group create -n user-mgmt-rg -l eastus

# Create app service plan
az appservice plan create -n user-mgmt-plan -g user-mgmt-rg --sku F1

# Create web app
az webapp create -n user-mgmt-app -g user-mgmt-rg --plan user-mgmt-plan

# Configure deployment
az webapp deployment source config-zip -g user-mgmt-rg -n user-mgmt-app --src deployment.zip

# Or push with git
az webapp deployment user set --user-name YOUR_USERNAME --user-password YOUR_PASSWORD
git remote add azure https://YOUR_USERNAME@user-mgmt-app.scm.azurewebsites.net:443/user-mgmt-app.git
git push azure main
```

Your URL: `https://user-mgmt-app.azurewebsites.net`

---

### Option 6: **Glitch** (Browser-Based)

Fastest way to share code for testing:

1. Go to [glitch.com](https://glitch.com)
2. Click "New Project" → "Clone from GitHub"
3. Paste your repo URL
4. Glitch auto-deploys!

Your URL: `https://YOUR_PROJECT_NAME.glitch.me`

---

## 📝 Deployment Checklist

Before deploying, make sure:

- [ ] All files are committed to git
- [ ] `.env` file is in `.gitignore` (don't push secrets!)
- [ ] `package.json` exists with all dependencies
- [ ] `npm start` works locally
- [ ] Server runs on `process.env.PORT` (all platforms handle this)

---

## 🔗 Getting a Public URL

After deploying on any platform above, you'll get a URL like:

```
https://user-management-api.onrender.com
```

### Update UI to Use Deployed API

If UI is separate from API, update the `API_URL` in `public/index.html`:

```javascript
// Change this line from:
const API_URL = '/api' || 'http://localhost:3000';

// To your deployed URL:
const API_URL = 'https://your-deployed-url.com';
```

---

## 🧪 Test Your Deployed API

### Using cURL

```bash
# Create user
curl -X POST https://user-management-api.onrender.com/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","age":30}'

# Get all users
curl https://user-management-api.onrender.com/users
```

### Using Your UI

Open your deployed URL in browser:
```
https://user-management-api.onrender.com
```

---

## 📊 Comparison Table

| Platform | Price | Setup Time | Free Tier | Auto-Deploy |
|----------|-------|-----------|-----------|------------|
| **Render** | Free | 5 min | ✅ Yes | ✅ Yes |
| **Railway** | Free credits | 3 min | ✅ Yes | ✅ Yes |
| **Heroku** | From $7/mo | 5 min | ❌ No | ✅ Yes |
| **Azure** | Free tier | 10 min | ✅ Yes | ✅ Yes |
| **Glitch** | Free | 2 min | ✅ Yes | ✅ Auto |
| **Replit** | Free | 1 min | ✅ Yes | ✅ Yes |

---

## 🚨 Troubleshooting

### App keeps restarting
- Check `server.js` listens on `process.env.PORT`
- Make sure no syntax errors in code

### API returns 404
- Verify `/users` endpoint exists
- Check if static files are being served

### Database lost after deploy
- Each deploy might reset the JSON file
- Consider adding a real database for production

### Cold starts (app takes time to wake)
- Free tiers go to sleep after inactivity
- Paid tiers solve this

---

## 📌 Next Steps

1. **Choose a platform** from the options above
2. **Push code to GitHub** (all platforms integrate with GitHub)
3. **Link your repository** in the platform's dashboard
4. **Get your public URL** (usually instant)
5. **Share the link** with your reviewer/team

---

## 💡 Pro Tips

- **Docker:** Deploy with Docker for more control
  ```bash
  docker build -t user-api .
  docker run -p 3000:3000 user-api
  ```

- **Environment Variables:** Store sensitive data in platform settings:
  ```
  NODE_ENV = production
  PORT = 3000
  ```

- **Monitoring:** Use platform's built-in logging:
  - Render: Dashboard → Logs
  - Railway: Dashboard → Logs
  - Heroku: `heroku logs --tail`

---

## 🎉 Success!

Once deployed, share this link with your reviewer:

```
✅ https://your-deployed-api.com
```

That's it! Your API is now publicly accessible. 🚀

---

## 🆘 Still Stuck?

1. Check the platform's documentation
2. Look at build logs for errors
3. Ensure `npm start` works locally first
4. Verify all dependencies in `package.json`
