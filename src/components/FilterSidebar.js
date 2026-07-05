import React from 'react';
import './FilterSidebar.css';

const FilterSidebar = ({ filters, setFilters, onReset }) => {
  const cities = [
    "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa", 
    "Gurgaon", "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="sidebar">
      <h3>🔍 Filter Hotels</h3>
      
      <div className="filter-group">
        <label>City / Location</label>
        <select name="location" value={filters.location} onChange={handleChange}>
          <option value="">All Cities</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Min Price (₹)</label>
        <input 
          type="number" 
          name="min_price" 
          placeholder="0" 
          value={filters.min_price} 
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label>Max Price (₹)</label>
        <input 
          type="number" 
          name="max_price" 
          placeholder="50000" 
          value={filters.max_price} 
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label>Min Rating</label>
        <select name="min_rating" value={filters.min_rating} onChange={handleChange}>
          <option value="">Any Rating</option>
          <option value="3.0">3.0 ★ & above</option>
          <option value="4.0">4.0 ★ & above</option>
          <option value="4.5">4.5 ★ & above</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select name="order_by" value={filters.order_by} onChange={handleChange}>
          <option value="">Default</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Rating: High to Low</option>
        </select>
      </div>

      <button className="reset-btn" onClick={onReset}>Clear Filters</button>
    </div>
  );
};

export default FilterSidebar;