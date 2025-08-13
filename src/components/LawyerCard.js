import React from 'react';

const LawyerCard = ({ lawyer }) => {
  return (
    <div className="lawyer-card">
      <img src={lawyer.thumbnail} alt={lawyer.name} />
      <div className="details">
        <h4>{lawyer.name}</h4>
        <p>{lawyer.specialization}</p>
        <div className="rating">Rating: {lawyer.rating} ★</div>
        <button>Contact</button>
        
      </div>
    </div>
  );
};

export default LawyerCard;
