const Game = require('../models/Game');
const OddsService = require('../services/oddsService');

const oddsService = new OddsService(process.env.ODDS_API_KEY);

// Fetch and update odds from API
exports.updateOdds = async (req, res) => {
  try {
    console.log('Fetching odds from API...');
    const apiData = await oddsService.fetchOdds();
    const transformedData = oddsService.transformOddsData(apiData);

    let updated = 0;
    let created = 0;

    for (const gameData of transformedData) {
      const existingGame = await Game.findOne({ gameId: gameData.gameId });

      if (existingGame) {
        // Update existing game
        existingGame.bookmakers = gameData.bookmakers;
        existingGame.lastFetched = gameData.lastFetched;
        existingGame.commenceTime = gameData.commenceTime;
        await existingGame.save();
        updated++;
      } else {
        // Create new game
        await Game.create(gameData);
        created++;
      }
    }

    res.json({
      success: true,
      message: `Updated ${updated} games, created ${created} new games`,
      totalGames: transformedData.length
    });
  } catch (error) {
    console.error('Error updating odds:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating odds',
      error: error.message
    });
  }
};

// Get current week's games
exports.getCurrentWeekGames = async (req, res) => {
  try {
    const now = new Date();
    const currentSeason = oddsService.getCurrentSeason();

    // Get games from the current week (Thu-Mon window)
    const thursdayStart = getThursdayOfCurrentWeek(now);
    const mondayEnd = new Date(thursdayStart);
    mondayEnd.setDate(mondayEnd.getDate() + 5); // Thursday + 5 days = Tuesday
    mondayEnd.setHours(23, 59, 59, 999);

    const games = await Game.find({
      season: currentSeason,
      commenceTime: {
        $gte: thursdayStart,
        $lte: mondayEnd
      }
    }).sort({ commenceTime: 1 });

    res.json({
      success: true,
      count: games.length,
      weekStart: thursdayStart,
      weekEnd: mondayEnd,
      games: games
    });
  } catch (error) {
    console.error('Error fetching current week games:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching games',
      error: error.message
    });
  }
};

// Get games by specific week number
exports.getGamesByWeek = async (req, res) => {
  try {
    const { week, season } = req.params;
    const currentSeason = season || oddsService.getCurrentSeason();

    const games = await Game.find({
      week: parseInt(week),
      season: parseInt(currentSeason)
    }).sort({ commenceTime: 1 });

    res.json({
      success: true,
      week: parseInt(week),
      season: parseInt(currentSeason),
      count: games.length,
      games: games
    });
  } catch (error) {
    console.error('Error fetching games by week:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching games',
      error: error.message
    });
  }
};

// Get all games
exports.getAllGames = async (req, res) => {
  try {
    const games = await Game.find().sort({ commenceTime: 1 });
    res.json({
      success: true,
      count: games.length,
      games: games
    });
  } catch (error) {
    console.error('Error fetching all games:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching games',
      error: error.message
    });
  }
};

// Helper function to get Thursday of current week
function getThursdayOfCurrentWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day >= 4 ? 4 - day : -(3 + day); // Thursday is day 4
  const thursday = new Date(d);
  thursday.setDate(d.getDate() + diff);
  thursday.setHours(0, 0, 0, 0);
  return thursday;
}

module.exports = exports;
