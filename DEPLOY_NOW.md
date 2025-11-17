# Deploy Your NFL Odds Tracker - Step by Step

Follow these steps in order. Should take about 20 minutes total.

---

## STEP 1: Create GitHub Repository (3 minutes)

1. Go to https://github.com/new
2. Repository name: `nfl-odds-tracker`
3. Make it **Public** (required for free hosting)
4. **DON'T** initialize with README (we already have one)
5. Click **"Create repository"**

6. Copy the commands GitHub shows you, but use these instead:

```bash
cd /Users/joeytest/nfl-odds-tracker
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nfl-odds-tracker.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username!

---

## STEP 2: Set Up MongoDB Atlas (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up (use Google/GitHub for faster signup)
3. Click **"Create"** to create a free cluster
4. Choose:
   - Cloud Provider: **AWS**
   - Region: **Any US region**
   - Cluster Tier: **M0 Sandbox** (FREE)
   - Cluster Name: `nfl-odds`
5. Click **"Create Cluster"** (takes 3-5 minutes)

6. While cluster is creating:
   - Click **"Database Access"** (left sidebar)
   - Click **"Add New Database User"**
   - Username: `nflodds`
   - Password: Click **"Autogenerate Secure Password"** - SAVE THIS PASSWORD!
   - User Privileges: **Atlas admin**
   - Click **"Add User"**

7. Click **"Network Access"** (left sidebar)
   - Click **"Add IP Address"**
   - Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Click **"Confirm"**

8. Click **"Database"** (left sidebar)
   - Click **"Connect"** on your cluster
   - Choose **"Connect your application"**
   - Copy the connection string (looks like):
     ```
     mongodb+srv://nflodds:<password>@nfl-odds.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - **IMPORTANT**: Replace `<password>` with the password you saved earlier
   - **SAVE THIS FULL CONNECTION STRING** - you'll need it!

---

## STEP 3: Deploy Backend to Railway (5 minutes)

1. Go to https://railway.app
2. Click **"Login"** → **"Login with GitHub"**
3. Authorize Railway to access your GitHub
4. Click **"New Project"**
5. Click **"Deploy from GitHub repo"**
6. Select `nfl-odds-tracker`
7. Click **"Add variables"**
8. Add these 4 environment variables:

   | Name | Value |
   |------|-------|
   | `MONGODB_URI` | (Paste your MongoDB connection string from Step 2) |
   | `ODDS_API_KEY` | `c6c07b77a5b513b57695a9d80986637c` |
   | `NODE_ENV` | `production` |
   | `PORT` | `5000` |

9. Click **"Deploy"**
10. Wait for deployment (watch the logs - takes 2-3 minutes)
11. Once deployed, click **"Settings"** tab
12. Scroll to **"Networking"** → Click **"Generate Domain"**
13. **SAVE YOUR RAILWAY URL** (e.g., `https://nfl-odds-tracker-production.up.railway.app`)

---

## STEP 4: Deploy Frontend to Vercel (5 minutes)

1. Go to https://vercel.com
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Click **"Import Project"** → **"Import Git Repository"**
4. Find and select `nfl-odds-tracker`
5. Click **"Import"**
6. Configure project:
   - **Framework Preset**: Create React App
   - **Root Directory**: Click **"Edit"** → Type `frontend`
   - **Build Command**: `npm run build` (should be auto-filled)
   - **Output Directory**: `build` (should be auto-filled)

7. Click **"Environment Variables"**
8. Add this variable:
   - Name: `REACT_APP_API_URL`
   - Value: (Paste your Railway URL from Step 3)
   - **Example**: `https://nfl-odds-tracker-production.up.railway.app`

9. Click **"Deploy"**
10. Wait 3-5 minutes for build to complete
11. You'll see **"Congratulations!"** with your live URL!

---

## STEP 5: Test Your Live Site! 🎉

1. Click your Vercel URL (e.g., `https://nfl-odds-tracker.vercel.app`)
2. You should see your NFL Odds Tracker!
3. If games don't load immediately, click **"Update Odds"**
4. Share your URL with friends!

---

## Troubleshooting

### "No games found"
- Click the "Update Odds" button
- Check Railway logs for errors (Railway dashboard → Logs tab)

### "Failed to load games"
- Verify Railway backend is running (check Railway dashboard)
- Make sure `REACT_APP_API_URL` in Vercel matches your Railway URL
- Check that Railway URL includes `https://` (not http://)

### Backend errors in Railway logs
- Verify MongoDB connection string is correct
- Make sure you replaced `<password>` with your actual password
- Check that IP whitelist in MongoDB allows 0.0.0.0/0

---

## Your Final URLs

After deployment, save these:

- **Your Website**: `https://your-app.vercel.app` ← Share this!
- **Backend API**: `https://your-app.railway.app`
- **MongoDB**: In Atlas dashboard

---

## Updating Your Site Later

Made changes? Just push to GitHub:

```bash
cd /Users/joeytest/nfl-odds-tracker
git add .
git commit -m "Your update message"
git push
```

Vercel and Railway will automatically redeploy!

---

## Need Help?

- Check DEPLOYMENT_GUIDE.md for more detailed instructions
- Railway logs show backend errors
- Vercel logs show frontend errors
- MongoDB Atlas shows database connection issues
