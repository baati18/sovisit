import React from 'react';

export default function DestinationCard({ destination, onBook }) {
  return (
    <div className="destination-card fade-in">
      <div className="destination-image">
      <img src={destination.image} alt={destination.name} />

        <div className="region-badge">{destination.region}</div>
        <div className="destination-overlay">
          <h3>
            <i className="fas fa-map-marker-alt"></i>
            {destination.name}
          </h3>
        </div>
      </div>
      <div className="destination-content">
        <p>{destination.description}</p>

        <div className="destination-features">
          <div className="feature-item">
            <i className="fas fa-clock"></i>
            <div className="feature-label">Best Time</div>
            <div className="feature-value">{destination.bestTime}</div>
          </div>
          <div className="feature-item">
            <i className="fas fa-temperature-high"></i>
            <div className="feature-label">Climate</div>
            <div className="feature-value">{destination.climate}</div>
          </div>
          <div className="feature-item">
            <i className="fas fa-star"></i>
            <div className="feature-label">Rating</div>
            <div className="feature-value">{destination.rating}/5</div>
          </div>
        </div>

        <div className="destination-price">
          <div>
            <div className="price-amount">${destination.price}</div>
            <div className="price-duration">per person</div>
          </div>
          <button className="btn-destination" onClick={() => onBook && onBook(destination.name)}>
            <i className="fas fa-calendar-alt"></i>
            Book Tour
          </button>
        </div>
      </div>
    </div>
  );
}
