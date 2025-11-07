# NFL Odds Tracker - Deployment Guide

Follow these steps to deploy your app and get a shareable URL!

## Step 1: Set Up MongoDB Atlas (Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a **FREE** cluster (M0 Sandbox)
4. Click **"Connect"** on your cluster
5. Create a database user:
   - Username: `nflodds`
   - Password: (generate a strong password - save it!)
6. **Whitelist IP Address**: Choose "Allow access from anywhere" (0.0.0.0/0)
7. Click **"Connect"** → **"Connect your application"**
8. Copy the connection string (looks like):
   ```
   mongodb+srv://nflodds:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
9. Replace `<password>` with your actual password
10. Save this connection string - you'll need it!

## Step 2: Deploy Backend to Railway

1. Go to https://railway.app
2. Sign up with GitHub (free account)
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Connect your GitHub account
5. **First, push your code to GitHub:**

   In your terminal, run:
   ```bash
   cd /Users/joeytest/nfl-odds-tracker
   git init
   git add .
   git commit -m "Initial commit - NFL Odds Tracker"

   # Create a new repo on GitHub.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/nfl-odds-tracker.git
   git branch -M main
   git push -u origin main
   ```

6. Back in Railway, select your `nfl-odds-tracker` repository
7. Railway will detect it's a Node.js app
8. Click on your service → **"Variables"** tab
9. Add these environment variables:
   ```
   MONGODB_URI = (paste your MongoDB Atlas connection string)
   ODDS_API_KEY = c6c07b77a5b513b57695a9d80986637c
   NODE_ENV = production
   PORT = 5000
   ```
10. Railway will automatically deploy!
11. Click **"Settings"** → **"Generate Domain"** to get your backend URL
12. Save this URL (e.g., `https://your-app.railway.app`)

## Step 3: Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Sign up with GitHub (free account)
3. Click **"Add New"** → **"Project"**
4. Import your `nfl-odds-tracker` repository
5. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
6. Add Environment Variable:
   ```
   REACT_APP_API_URL = (your Railway backend URL)
   ```
7. Click **"Deploy"**
8. Vercel will give you a URL like: `https://nfl-odds-tracker.vercel.app`

## Step 4: Update Frontend to Use Production API

Before deploying to Vercel, we need to update the frontend to use environment variables:

In `frontend/src/App.js`, change the axios calls to use:
```javascript
const API_URL = process.env.REACT_APP_API_URL || '';
// Then use: axios.get(`${API_URL}/api/odds/current-week`)
```

## Step 5: Share Your Site! 🎉

Your site will be live at: `https://your-app-name.vercel.app`

Share this URL with anyone - they can access it from any device!

## Troubleshooting

### Backend not connecting to MongoDB
- Check your MongoDB Atlas IP whitelist
- Verify connection string has correct password
- Check Railway logs for errors

### Frontend can't reach backend
- Verify REACT_APP_API_URL is set in Vercel
- Check Railway backend is running
- Ensure Railway domain is generated

### Odds not updating
- Check Railway environment variables
- Verify ODDS_API_KEY is correct
- Check Railway logs for API errors

## Costs

All services have free tiers:
- **MongoDB Atlas**: 512MB storage (plenty for this app)
- **Railway**: 500 hours/month (more than enough)
- **Vercel**: Unlimited hobby projects

Your app should run completely free!

## Future Updates

To update your deployed site:
1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update message"
   git push
   ```
3. Railway and Vercel auto-deploy new changes!
