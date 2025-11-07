import React, { useState } from 'react';
import './GameCard.css';

function GameCard({ game, formatDate }) {
  const [selectedBookmaker, setSelectedBookmaker] = useState(0);

  const bookmakerNames = {
    'draftkings': 'DraftKings',
    'fanduel': 'FanDuel',
    'betmgm': 'BetMGM',
    'williamhill_us': 'Caesars',
    'barstool': 'Barstool',
    'pointsbetus': 'PointsBet'
  };

  const formatOdds = (price) => {
    if (!price) return 'N/A';
    return price > 0 ? `+${price}` : price;
  };

  const currentBookmaker = game.bookmakers[selectedBookmaker];

  return (
    <div className="game-card">
      <div className="game-header">
        <div className="game-time">
          {formatDate(new Date(game.commenceTime))}
        </div>
      </div>

      <div className="matchup">
        <div className="team away-team">
          <span className="team-name">{game.awayTeam}</span>
          <span className="at-symbol">@</span>
        </div>
        <div className="team home-team">
          <span className="team-name">{game.homeTeam}</span>
        </div>
      </div>

      {game.bookmakers.length > 0 && (
        <>
          <div className="bookmaker-tabs">
            {game.bookmakers.map((bookmaker, index) => (
              <button
                key={bookmaker.bookmaker}
                className={`bookmaker-tab ${selectedBookmaker === index ? 'active' : ''}`}
                onClick={() => setSelectedBookmaker(index)}
              >
                {bookmakerNames[bookmaker.bookmaker] || bookmaker.bookmaker}
              </button>
            ))}
          </div>

          {currentBookmaker && (
            <div className="odds-container">
              {/* Spreads */}
              {currentBookmaker.spreads.away && currentBookmaker.spreads.home && (
                <div className="odds-section">
                  <h4 className="odds-title">Spread</h4>
                  <div className="odds-row">
                    <div className="odds-cell">
                      <span className="team-abbr">Away:</span>
                      <span className="spread-value">
                        {currentBookmaker.spreads.away.point > 0 ? '+' : ''}
                        {currentBookmaker.spreads.away.point}
                      </span>
                      <span className="odds-value">
                        {formatOdds(currentBookmaker.spreads.away.price)}
                      </span>
                    </div>
                    <div className="odds-cell">
                      <span className="team-abbr">Home:</span>
                      <span className="spread-value">
                        {currentBookmaker.spreads.home.point > 0 ? '+' : ''}
                        {currentBookmaker.spreads.home.point}
                      </span>
                      <span className="odds-value">
                        {formatOdds(currentBookmaker.spreads.home.price)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Totals */}
              {currentBookmaker.totals.over && currentBookmaker.totals.under && (
                <div className="odds-section">
                  <h4 className="odds-title">Total</h4>
                  <div className="odds-row">
                    <div className="odds-cell">
                      <span className="team-abbr">Over:</span>
                      <span className="spread-value">
                        {currentBookmaker.totals.over.point}
                      </span>
                      <span className="odds-value">
                        {formatOdds(currentBookmaker.totals.over.price)}
                      </span>
                    </div>
                    <div className="odds-cell">
                      <span className="team-abbr">Under:</span>
                      <span className="spread-value">
                        {currentBookmaker.totals.under.point}
                      </span>
                      <span className="odds-value">
                        {formatOdds(currentBookmaker.totals.under.price)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="last-update">
                Updated: {new Date(currentBookmaker.lastUpdate).toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true
                })}
              </div>
            </div>
          )}
        </>
      )}

      {game.bookmakers.length === 0 && (
        <div className="no-odds">No odds available</div>
      )}
    </div>
  );
}

export default GameCard;
