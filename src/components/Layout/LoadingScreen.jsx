import React, { useState, useEffect } from 'react';

const LoadingScreen = () => {
  const wasteFacts = [
    {
      fact: "A single plastic bottle takes 450 years to decompose.",
      icon: "🍶"
    },
    {
      fact: "Recycling one ton of paper saves 17 trees and 7,000 gallons of water.",
      icon: "🌳"
    },
    {
      fact: "Food waste in landfills produces methane, a greenhouse gas 25x more potent than CO2.",
      icon: "🍎"
    },
    {
      fact: "The average person generates 4.5 pounds of trash per day.",
      icon: "📊"
    },
    {
      fact: "Recycling aluminum cans saves 95% of the energy needed to make new ones.",
      icon: "♻️"
    },
    {
      fact: "E-waste is the world's fastest-growing waste stream, growing 3x faster than the population.",
      icon: "💻"
    },
    {
      fact: "Composting organic waste can reduce methane emissions by up to 50%.",
      icon: "🌱"
    },
    {
      fact: "Only 9% of all plastic ever produced has been recycled.",
      icon: "📉"
    }
  ];

  const [currentFact, setCurrentFact] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % wasteFacts.length);
    }, 3000); // Change fact every 3 seconds

    return () => clearInterval(interval);
  }, [wasteFacts.length]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #2ecc71, #3498db)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      zIndex: 9999
    }}>
      <div style={{ textAlign: 'center', maxWidth: '600px', padding: '2rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>
          🗑️ BinConnect
        </h1>
        
        <div style={{ marginBottom: '3rem' }}>
          <div className="loading-spinner" style={{
            width: '50px',
            height: '50px',
            border: '5px solid rgba(255,255,255,0.3)',
            borderTop: '5px solid white',
            borderRadius: '50%',
            margin: '0 auto',
            animation: 'spin 1s linear infinite'
          }}></div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '2rem',
          borderRadius: '10px',
          minHeight: '150px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            {wasteFacts[currentFact].icon} Did You Know?
          </h3>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
            {wasteFacts[currentFact].fact}
          </p>
        </div>

        <p style={{ marginTop: '2rem', fontSize: '1rem', opacity: '0.8' }}>
          Loading BinConnect...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
