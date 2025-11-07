require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');
const oddsRoutes = require('./routes/odds');
const OddsService = require('./services/oddsService');
const Game = require('./models/Game');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/odds', oddsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Automatic odds update function
async function automaticOddsUpdate() {
  try {
    console.log(`[${new Date().toISOString()}] Running automatic odds update...`);

    const oddsService = new OddsService(process.env.ODDS_API_KEY);
    const apiData = await oddsService.fetchOdds();
    const transformedData = oddsService.transformOddsData(apiData);

    let updated = 0;
    let created = 0;

    for (const gameData of transformedData) {
      const existingGame = await Game.findOne({ gameId: gameData.gameId });

      if (existingGame) {
        existingGame.bookmakers = gameData.bookmakers;
        existingGame.lastFetched = gameData.lastFetched;
        existingGame.commenceTime = gameData.commenceTime;
        await existingGame.save();
        updated++;
      } else {
        await Game.create(gameData);
        created++;
      }
    }

    console.log(`✅ Automatic update complete: ${updated} updated, ${created} created`);
  } catch (error) {
    console.error('❌ Automatic update failed:', error.message);
  }
}

// Schedule automatic updates
// Run every 5 minutes during game weeks (Thursday through Monday)
cron.schedule('*/5 * * * *', () => {
  const now = new Date();
  const dayOfWeek = now.getDay();

  // Run on Thursday (4), Friday (5), Saturday (6), Sunday (0), Monday (1)
  if (dayOfWeek === 0 || dayOfWeek === 1 || dayOfWeek >= 4) {
    automaticOddsUpdate();
  }
});

// Run a less frequent update on Tuesday and Wednesday
cron.schedule('0 */2 * * 2,3', () => {
  automaticOddsUpdate();
});

// Initial update on server start
if (process.env.ODDS_API_KEY && process.env.ODDS_API_KEY !== 'your_api_key_here') {
  setTimeout(() => {
    console.log('Running initial odds fetch...');
    automaticOddsUpdate();
  }, 3000);
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔄 Automatic updates scheduled`);
});
