import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import GameCard from './components/GameCard';
import Header from './components/Header';

// Use environment variable for API URL, fallback to proxy in development
const API_URL = process.env.REACT_APP_API_URL || '';

function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [weekInfo, setWeekInfo] = useState(null);

  const fetchGames = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/api/odds/current-week`);
      setGames(response.data.games);
      setWeekInfo({
        weekStart: new Date(response.data.weekStart),
        weekEnd: new Date(response.data.weekEnd)
      });
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching games:', err);
      setError('Failed to load games. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const manualUpdate = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/api/odds/update`);
      await fetchGames();
    } catch (err) {
      console.error('Error updating odds:', err);
      setError('Failed to update odds. Please check your API key.');
    }
  };

  useEffect(() => {
    fetchGames();

    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchGames, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const groupGamesByDay = (games) => {
    const grouped = {};
    games.forEach(game => {
      const date = new Date(game.commenceTime);
      const dayKey = date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
      if (!grouped[dayKey]) {
        grouped[dayKey] = [];
      }
      grouped[dayKey].push(game);
    });
    return grouped;
  };

  if (loading && games.length === 0) {
    return (
      <div className="App">
        <Header />
        <div className="loading">Loading games...</div>
      </div>
    );
  }

  const groupedGames = groupGamesByDay(games);

  return (
    <div className="App">
      <Header
        lastUpdated={lastUpdated}
        onUpdate={manualUpdate}
        weekInfo={weekInfo}
      />

      {error && <div className="error">{error}</div>}

      {games.length === 0 ? (
        <div className="no-games">
          <h2>No games found for this week</h2>
          <p>Click "Update Odds" to fetch the latest data from the API</p>
        </div>
      ) : (
        <div className="games-container">
          {Object.entries(groupedGames).map(([day, dayGames]) => (
            <div key={day} className="day-section">
              <h2 className="day-header">{day}</h2>
              <div className="games-grid">
                {dayGames.map(game => (
                  <GameCard key={game._id} game={game} formatDate={formatDate} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
