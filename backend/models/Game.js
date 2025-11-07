const mongoose = require('mongoose');

const BookmakerOddsSchema = new mongoose.Schema({
  bookmaker: {
    type: String,
    required: true
  },
  lastUpdate: {
    type: Date,
    required: true
  },
  spreads: {
    home: {
      point: Number,
      price: Number
    },
    away: {
      point: Number,
      price: Number
    }
  },
  totals: {
    over: {
      point: Number,
      price: Number
    },
    under: {
      point: Number,
      price: Number
    }
  }
});

const GameSchema = new mongoose.Schema({
  gameId: {
    type: String,
    required: true,
    unique: true
  },
  sport: {
    type: String,
    default: 'americanfootball_nfl'
  },
  commenceTime: {
    type: Date,
    required: true
  },
  homeTeam: {
    type: String,
    required: true
  },
  awayTeam: {
    type: String,
    required: true
  },
  week: {
    type: Number,
    required: true
  },
  season: {
    type: Number,
    required: true
  },
  bookmakers: [BookmakerOddsSchema],
  lastFetched: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient querying
GameSchema.index({ week: 1, season: 1, commenceTime: 1 });

module.exports = mongoose.model('Game', GameSchema);
