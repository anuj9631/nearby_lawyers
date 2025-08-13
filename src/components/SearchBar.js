import React, { useState } from 'react';
import './SearchBox.css';

const SearchBox = ({ onSearch }) => {
  const [searchMode, setSearchMode] = useState('name');
  const [query, setQuery] = useState('');
  const [range, setRange] = useState('');
  const [locationError, setLocationError] = useState('');

  const handleModeChange = (event) => {
    setSearchMode(event.target.value);
    setQuery('');
    setRange('');
    setLocationError('');
  };

  const handleLocationPermission = (callback) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          callback(userLocation);
        },
        (error) => {
          let message = '';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location access denied. Please enable location services.';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location information is unavailable.';
              break;
            case error.TIMEOUT:
              message = 'The request to get user location timed out.';
              break;
            default:
              message = 'An unknown error occurred while retrieving location.';
          }
          setLocationError(message);
        },
        { timeout: 10000 }
      );
    } else {
      setLocationError('Geolocation is not supported by this browser.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (searchMode === 'name') {
      const geocodedLocation = await geocodeLocation(query);
      const locations = [{ location: geocodedLocation }];
      onSearch(locations);
    } else if (searchMode === 'nearby') {
      handleLocationPermission((userLocation) => {
        const nearbyLawyers = findNearbyLawyers(userLocation, parseFloat(range));
        onSearch(nearbyLawyers);
      });
    }
  };

  const geocodeLocation = async (locationName) => {
    const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(locationName)}&key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}`);
    const data = await response.json();
    if (data.status === 'OK') {
      return data.results[0].geometry.location;
    } else {
      setLocationError('Unable to find location.');
      return null;
    }
  };

  const findNearbyLawyers = (userLocation, range) => {
    // Logic to find nearby lawyers within the given range
    // This is a placeholder and should be replaced with actual logic
    return [
      { location: userLocation, name: 'Mr. Nearby Lawyer', specialization: 'Corporate Law', rating: 4.3, thumbnail: 'default-thumbnail.jpg' },
      // Add more nearby lawyers as needed
    ];
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <div className="search-input">
          {searchMode === 'name' ? (
            <input
              type="text"
              placeholder="Enter location name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          ) : (
            <>
              <input
                type="number"
                placeholder="Enter range in km"
                value={range}
                onChange={(e) => setRange(e.target.value)}
              />
              <span>km from your current location</span>
            </>
          )}
        </div>
        <div className="search-mode">
          <label>
            <input
              type="radio"
              name="radio"
              value="name"
              checked={searchMode === 'name'}
              onChange={handleModeChange}
            />
            <span>Search by Name</span>
          </label>
          <label>
            <input
              type="radio"
              name="radio"
              value="nearby"
              checked={searchMode === 'nearby'}
              onChange={handleModeChange}
            />
            <span>Search Nearby</span>
          </label>
        </div>
        {locationError && <div className="error-message">{locationError}</div>}
        <button type="submit">Search</button>
      </form>
    </div>
  );
};

export default SearchBox;
