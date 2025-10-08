// src/components/Card.js
import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-white shadow rounded-lg p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;