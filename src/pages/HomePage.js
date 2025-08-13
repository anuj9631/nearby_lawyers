import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MapComponent from '../components/MapComponent';
import LawyerCard from '../components/LawyerCard';
import eDraftingLogo from '../assets/e-drafting_logo.png';

const HomePage = () => {
  const [lawyers, setLawyers] = useState([]);

  const handleSearch = (locations) => {
    // Update the state with the search results
    setLawyers(locations);
  };

  return (
    <div>
      <header>
        <div className='logo'>
          <img src={eDraftingLogo} alt='eDraftingLogo' style={{ maxWidth: '250px', minWidth: '120px' }} />
        </div>
        <h1>Nearby Lawyers</h1>
      </header>
      <div className="search-bar">
        <SearchBar onSearch={handleSearch} />
      </div>
      <div className="map-container">
        <MapComponent lawyers={lawyers} />
      </div>
      <div className="lawyer-list">
        {lawyers.map((lawyer, index) => (
          <LawyerCard key={index} lawyer={lawyer} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
