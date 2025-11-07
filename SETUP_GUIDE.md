# Quick Setup Guide

Follow these steps to get your NFL Odds Tracker up and running in minutes.

## Step 1: Get The Odds API Key

1. Go to https://the-odds-api.com
2. Click "Get API Key" or "Sign Up"
3. Sign up with your email
4. Copy your API key from the dashboard
5. **Important**: The free tier gives you 500 requests/month

## Step 2: Install MongoDB

### Option A: Local MongoDB (Recommended for Development)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Run the installer
- MongoDB will start automatically

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Option B: MongoDB Atlas (Cloud - Free Tier)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster
3. Set up database access (create a user)
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string
6. Use it in your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nfl-odds
   ```

## Step 3: Install Dependencies

```bash
# Backend
cd nfl-odds-tracker/backend
npm install

# Frontend (in a new terminal)
cd nfl-odds-tracker/frontend
npm install
```

## Step 4: Configure Environment Variables

```bash
# In the backend directory
cd backend
cp .env.example .env
```

Edit `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nfl-odds
ODDS_API_KEY=paste_your_api_key_here
NODE_ENV=development
```

## Step 5: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📊 Environment: development
🔄 Automatic updates scheduled
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Browser should automatically open to http://localhost:3000

## Step 6: First Use

1. Click the **"Update Odds"** button in the top right
2. Wait a few seconds for data to load
3. You should see NFL games with odds from all sportsbooks!

## Verification Checklist

- [ ] MongoDB is running (check with `mongod` or MongoDB Compass)
- [ ] Backend server shows "MongoDB connected successfully"
- [ ] Backend server is running on port 5000
- [ ] Frontend opens in browser at http://localhost:3000
- [ ] You have a valid Odds API key in `.env`
- [ ] Clicking "Update Odds" fetches games without errors

## Common Issues

### MongoDB Connection Error

**Error:** `MongoServerError: connect ECONNREFUSED`

**Solution:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Windows
# Start MongoDB from Services or MongoDB Compass
```

### API Key Error

**Error:** `401 Unauthorized` or `Invalid API key`

**Solution:**
- Check that your API key is correctly pasted in `.env`
- No extra spaces or quotes
- Restart the backend server after changing `.env`

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find and kill the process using port 5000
# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Or change the port in backend/.env
PORT=5001
```

### No Games Showing

**Reasons:**
1. Haven't clicked "Update Odds" yet
2. NFL off-season (no games scheduled)
3. API request limit reached
4. Invalid API key

**Solution:**
- Click "Update Odds" button
- Check console logs for errors
- Verify API key is valid
- Check The Odds API dashboard for remaining requests

## Next Steps

- Games auto-update every 5 minutes during game days (Thu-Mon)
- Explore different bookmaker odds by clicking tabs on each game
- Check backend console for API usage stats
- Consider upgrading to a paid Odds API plan for more requests

## Need Help?

1. Check the main README.md for detailed documentation
2. Review console logs in both terminals for error messages
3. Verify all prerequisites are installed correctly
4. Ensure MongoDB is accessible and running

Enjoy tracking NFL odds!
