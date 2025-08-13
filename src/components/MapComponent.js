import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const MapComponent = ({ lawyers }) => {
  const mapStyles = { height: "70vh", width: "100%" };
  const defaultCenter = { lat: 28.7041, lng: 77.1025 }; // Default to New Delhi

  return (
    <LoadScript googleMapsApiKey="">
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={13}
        center={lawyers.length ? lawyers[0].location : defaultCenter}
      >
        {lawyers.map((lawyer, index) => (
          <Marker key={index} position={lawyer.location} />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
