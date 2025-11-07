const express = require('express');
const router = express.Router();
const oddsController = require('../controllers/oddsController');

// Update odds from API
router.post('/update', oddsController.updateOdds);

// Get current week's games
router.get('/current-week', oddsController.getCurrentWeekGames);

// Get games by week number
router.get('/week/:week/:season?', oddsController.getGamesByWeek);

// Get all games
router.get('/all', oddsController.getAllGames);

module.exports = router;
