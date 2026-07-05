import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FilterSidebar from './components/FilterSidebar';
import HotelCard from './components/HotelCard';
import './App.css';

function App() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewFavorites, setViewFavorites] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('hotel_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [filters, setFilters] = useState({
    location: '',
    min_price: '',
    max_price: '',
    min_rating: '',
    order_by: ''
  });

  // Fetch API function
  const fetchHotels = async () => {
    setLoading(true);
    setError(null);
    try {
      // Build search params query based on official documentation API endpoints
      let url = 'https://demohotelsapi.pythonanywhere.com/hotels/';
      let params = new URLSearchParams();

      if (searchTerm) {
        params.append('search', searchTerm);
      }
      if (filters.location) {
        params.append('location', filters.location);
      }
      if (filters.min_price) {
        params.append('min_price', filters.min_price);
      }
      if (filters.max_price) {
        params.append('max_price', filters.max_price);
      }
      if (filters.min_rating) {
        params.append('min_rating', filters.min_rating);
      }
      if (filters.order_by) {
        params.append('order_by', filters.order_by);
      }

      if (params.toString()) {
        url = `${url}?${params.toString()}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch hotels metadata');
      }
      const data = await response.json();
      
      // Handle array or pagination object wrappers gracefully
      if (Array.isArray(data)) {
        setHotels(data);
      } else if (data.results && Array.isArray(data.results)) {
        setHotels(data.results);
      } else {
        setHotels([]);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong while loading data.');
    } finally {
      setLoading(false);
    }
  };

  // Trigger loading when filters or searches change
  useEffect(() => {
    fetchHotels();
  }, [filters, searchTerm]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem('hotel_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleResetFilters = () => {
    setFilters({
      location: '',
      min_price: '',
      max_price: '',
      min_rating: '',
      order_by: ''
    });
    setSearchTerm('');
  };

  const toggleFavorite = (hotel) => {
    const isExist = favorites.some(fav => fav.id === hotel.id);
    if (isExist) {
      setFavorites(favorites.filter(fav => fav.id !== hotel.id));
    } else {
      setFavorites([...favorites, hotel]);
    }
  };

  const displayedHotels = viewFavorites ? favorites : hotels;

  return (
    <div className="app-container">
      <Navbar 
        favoritesCount={favorites.length} 
        viewFavorites={viewFavorites} 
        setViewFavorites={setViewFavorites} 
      />

      <div className="main-layout">
        {!viewFavorites && (
          <FilterSidebar 
            filters={filters} 
            setFilters={setFilters} 
            onReset={handleResetFilters} 
          />
        )}

        <div className="content-area">
          {!viewFavorites && (
            <div className="search-bar-container">
              <input 
                type="text" 
                placeholder="🔍 Search hotels by name or specific keywords..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          )}

          <div className="results-header">
            <h2>{viewFavorites ? "Your Bookmarked Hotels" : "Available Accommodations"}</h2>
            <p>Showing {displayedHotels.length} places</p>
          </div>

          {loading ? (
            <div className="status-message">🔄 Loading hotel options, please wait...</div>
          ) : error ? (
            <div className="status-message error-msg">❌ Error: {error}</div>
          ) : displayedHotels.length === 0 ? (
            <div className="status-message empty-msg">
              🧳 No hotels match your choices. Try changing filters or keyword criteria.
            </div>
          ) : (
            <div className="hotels-grid">
              {displayedHotels.map(hotel => (
                <HotelCard 
                  key={hotel.id} 
                  hotel={hotel} 
                  isFavorite={favorites.some(fav => fav.id === hotel.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;