import React from 'react';
import './HotelCard.css';

const HotelCard = ({ hotel, isFavorite, toggleFavorite }) => {
  // Use a reliable placeholder image if the API does not provide a valid image URL
  const hotelImage = hotel.image || `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60`;

  return (
    <div className="hotel-card">
      <div className="image-container">
        <img src={hotelImage} alt={hotel.name || 'Hotel'} onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60";
        }} />
        <button 
          className={`favorite-toggle ${isFavorite ? 'active' : ''}`}
          onClick={() => toggleFavorite(hotel)}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="hotel-info">
        <div className="hotel-header">
          <h3>{hotel.name || "Luxury Stay Hotel"}</h3>
          <span className="rating">⭐ {hotel.rating || "4.0"}</span>
        </div>
        <p className="location">📍 {hotel.location || "Unknown Location"}</p>
        <div className="hotel-footer">
          <div className="price-container">
            <span className="price-label">Price per night:</span>
            <span className="price-value">₹{hotel.price || "2,500"}</span>
          </div>
          <button className="book-btn" onClick={() => alert(`Redirecting to book ${hotel.name}!`)}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;