const axios = require('axios');

class OddsService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.the-odds-api.com/v4';
    this.sport = 'americanfootball_nfl';
    this.regions = 'us';
    this.markets = 'spreads,totals';
    // Target bookmakers
    this.bookmakers = 'draftkings,fanduel,betmgm,williamhill_us,barstool,pointsbetus';
  }

  async fetchOdds() {
    try {
      const url = `${this.baseURL}/sports/${this.sport}/odds`;
      const params = {
        apiKey: this.apiKey,
        regions: this.regions,
        markets: this.markets,
        bookmakers: this.bookmakers,
        oddsFormat: 'american'
      };

      const response = await axios.get(url, { params });

      // Log remaining requests
      console.log(`Remaining requests: ${response.headers['x-requests-remaining']}`);
      console.log(`Used requests: ${response.headers['x-requests-used']}`);

      return response.data;
    } catch (error) {
      console.error('Error fetching odds:', error.response?.data || error.message);
      throw error;
    }
  }

  // Calculate NFL week based on game date
  calculateNFLWeek(gameDate) {
    const seasonStart = new Date('2024-09-05'); // Approximate NFL season start
    const gameDateObj = new Date(gameDate);
    const diffTime = Math.abs(gameDateObj - seasonStart);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const week = Math.ceil(diffDays / 7);

    // NFL regular season is 18 weeks
    return Math.min(Math.max(week, 1), 18);
  }

  // Get current NFL season year
  getCurrentSeason() {
    const now = new Date();
    const year = now.getFullYear();
    // If before September, it's still previous season
    return now.getMonth() < 8 ? year - 1 : year;
  }

  transformOddsData(apiData) {
    return apiData.map(game => {
      const bookmakers = game.bookmakers.map(bookmaker => {
        const transformed = {
          bookmaker: bookmaker.key,
          lastUpdate: new Date(bookmaker.last_update),
          spreads: {},
          totals: {}
        };

        // Extract spreads
        const spreadsMarket = bookmaker.markets.find(m => m.key === 'spreads');
        if (spreadsMarket && spreadsMarket.outcomes) {
          const homeSpread = spreadsMarket.outcomes.find(o => o.name === game.home_team);
          const awaySpread = spreadsMarket.outcomes.find(o => o.name === game.away_team);

          if (homeSpread) {
            transformed.spreads.home = {
              point: homeSpread.point,
              price: homeSpread.price
            };
          }
          if (awaySpread) {
            transformed.spreads.away = {
              point: awaySpread.point,
              price: awaySpread.price
            };
          }
        }

        // Extract totals
        const totalsMarket = bookmaker.markets.find(m => m.key === 'totals');
        if (totalsMarket && totalsMarket.outcomes) {
          const over = totalsMarket.outcomes.find(o => o.name === 'Over');
          const under = totalsMarket.outcomes.find(o => o.name === 'Under');

          if (over) {
            transformed.totals.over = {
              point: over.point,
              price: over.price
            };
          }
          if (under) {
            transformed.totals.under = {
              point: under.point,
              price: under.price
            };
          }
        }

        return transformed;
      });

      return {
        gameId: game.id,
        sport: game.sport_key,
        commenceTime: new Date(game.commence_time),
        homeTeam: game.home_team,
        awayTeam: game.away_team,
        week: this.calculateNFLWeek(game.commence_time),
        season: this.getCurrentSeason(),
        bookmakers: bookmakers,
        lastFetched: new Date()
      };
    });
  }
}

module.exports = OddsService;
