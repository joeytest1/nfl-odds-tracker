# Quick Deploy Checklist

Use this as a quick reference while deploying.

## ☐ Step 1: MongoDB Atlas (5 min)
- [ ] Sign up at mongodb.com/cloud/atlas
- [ ] Create free M0 cluster
- [ ] Create database user
- [ ] Whitelist all IPs (0.0.0.0/0)
- [ ] Copy connection string
- [ ] Replace `<password>` in connection string

## ☐ Step 2: Push to GitHub (5 min)
```bash
cd /Users/joeytest/nfl-odds-tracker
git init
git add .
git commit -m "Initial commit"
# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/nfl-odds-tracker.git
git push -u origin main
```

## ☐ Step 3: Railway Backend (5 min)
- [ ] Sign up at railway.app with GitHub
- [ ] New Project → Deploy from GitHub
- [ ] Select nfl-odds-tracker repo
- [ ] Add environment variables:
  - MONGODB_URI
  - ODDS_API_KEY
  - NODE_ENV=production
  - PORT=5000
- [ ] Generate domain
- [ ] Copy backend URL

## ☐ Step 4: Update Frontend Code
- [ ] Update frontend/src/App.js to use backend URL
- [ ] Commit and push changes

## ☐ Step 5: Vercel Frontend (5 min)
- [ ] Sign up at vercel.com with GitHub
- [ ] Import nfl-odds-tracker repo
- [ ] Set Root Directory: `frontend`
- [ ] Add env var: REACT_APP_API_URL=(Railway URL)
- [ ] Deploy!

## ☐ Step 6: Test & Share!
- [ ] Visit your Vercel URL
- [ ] Verify games are loading
- [ ] Share with friends! 🎉

Your URL will be: `https://your-name-nfl-odds.vercel.app`
