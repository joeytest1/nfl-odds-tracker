import React from 'react';
import './Header.css';

function Header({ lastUpdated, onUpdate, weekInfo }) {
  const formatTime = (date) => {
    if (!date) return 'Never';
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(date);
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="title">🏈 NFL Odds Tracker</h1>
        <p className="subtitle">Live spreads & totals from 6 major sportsbooks</p>

        {weekInfo && (
          <div className="week-info">
            Week of {weekInfo.weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekInfo.weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
        )}
      </div>

      <div className="header-actions">
        <div className="last-updated">
          Last updated: {formatTime(lastUpdated)}
        </div>
        <button onClick={onUpdate} className="update-btn">
          Update Odds
        </button>
      </div>
    </header>
  );
}

export default Header;
