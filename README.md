# NFL Odds Tracker

A full-stack web application that automatically updates NFL spreads and over/unders from 6 major sportsbooks on a weekly basis (Thursday through Monday).

## Features

- **Live Odds Updates**: Automatic updates from The Odds API every 5 minutes during game days
- **6 Major Sportsbooks**: DraftKings, FanDuel, BetMGM, Caesars, Barstool, and PointsBet
- **Week-by-Week Display**: Games organized by day (Thursday - Monday)
- **Spreads & Totals**: View both point spreads and over/under totals
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Auto-refresh every 5 minutes, plus manual update button

## Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- The Odds API integration
- Node-cron for scheduled updates

### Frontend
- React 18
- Axios for API calls
- CSS3 with responsive design

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- The Odds API key (get one at https://the-odds-api.com)

## Installation

### 1. Clone or navigate to the project directory

```bash
cd nfl-odds-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nfl-odds
ODDS_API_KEY=your_actual_api_key_here
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Getting The Odds API Key

1. Visit https://the-odds-api.com
2. Sign up for a free account
3. The free tier includes 500 requests per month
4. Copy your API key and paste it in the backend `.env` file

## Running the Application

### Start MongoDB (if running locally)

```bash
mongod
```

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will run on http://localhost:5000

### Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
npm start
```

The frontend will run on http://localhost:3000

## Usage

1. **Initial Setup**: Click the "Update Odds" button to fetch the first set of data from The Odds API
2. **Automatic Updates**: The system automatically updates odds:
   - Every 5 minutes during game days (Thursday-Monday)
   - Every 2 hours on Tuesday and Wednesday
3. **View Games**: Games are organized by day and show all available sportsbook odds
4. **Compare Odds**: Click different bookmaker tabs on each game card to compare odds

## API Endpoints

### Backend API

- `GET /api/odds/current-week` - Get games for the current week (Thu-Mon)
- `GET /api/odds/week/:week/:season?` - Get games for a specific week
- `GET /api/odds/all` - Get all games in the database
- `POST /api/odds/update` - Manually trigger an odds update
- `GET /api/health` - Health check endpoint

## Database Schema

### Game Model

```javascript
{
  gameId: String,           // Unique ID from The Odds API
  sport: String,            // 'americanfootball_nfl'
  commenceTime: Date,       // Game start time
  homeTeam: String,         // Home team name
  awayTeam: String,         // Away team name
  week: Number,             // NFL week number (1-18)
  season: Number,           // NFL season year
  bookmakers: [{
    bookmaker: String,      // Bookmaker identifier
    lastUpdate: Date,       // Last update time
    spreads: {
      home: { point: Number, price: Number },
      away: { point: Number, price: Number }
    },
    totals: {
      over: { point: Number, price: Number },
      under: { point: Number, price: Number }
    }
  }],
  lastFetched: Date
}
```

## Customization

### Update Frequency

Edit `backend/server.js` to change the cron schedule:

```javascript
// Current: Every 5 minutes during game days
cron.schedule('*/5 * * * *', () => { ... });

// Example: Every 10 minutes
cron.schedule('*/10 * * * *', () => { ... });
```

### Bookmakers

Edit `backend/services/oddsService.js` to change which bookmakers are tracked:

```javascript
this.bookmakers = 'draftkings,fanduel,betmgm,williamhill_us,barstool,pointsbetus';
```

Available bookmakers can be found in The Odds API documentation.

## Deployment

### Backend Deployment (Heroku, Railway, Render, etc.)

1. Set environment variables in your hosting platform
2. Ensure MongoDB is accessible (use MongoDB Atlas for cloud hosting)
3. Deploy the backend directory

### Frontend Deployment (Vercel, Netlify, etc.)

1. Build the production version: `npm run build`
2. Deploy the `build` folder
3. Update API endpoint in frontend code to point to your deployed backend

## Important Notes

- **API Rate Limits**: The free tier of The Odds API has 500 requests/month
- **Monitoring**: Keep track of API usage in the server console logs
- **Data Retention**: Old games remain in the database - consider adding cleanup scripts
- **Time Zones**: All times are displayed in the user's local timezone

## Troubleshooting

### "No games found"
- Click "Update Odds" to fetch data from the API
- Check that your API key is valid
- Ensure MongoDB is running

### API errors
- Verify your API key in `.env`
- Check remaining API requests in console logs
- Ensure internet connection is active

### MongoDB connection errors
- Verify MongoDB is running
- Check MONGODB_URI in `.env`
- For MongoDB Atlas, ensure IP whitelist is configured

## Future Enhancements

- Historical odds tracking and charts
- Line movement indicators
- Player props
- Live scores integration
- Email/SMS alerts for line changes
- Multiple sport support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Credits

- Odds data provided by [The Odds API](https://the-odds-api.com)
- Built with React and Node.js
