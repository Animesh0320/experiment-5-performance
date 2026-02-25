import React from 'react';

const HeavyChart = () => {
  return (
    <div style={{
      height: '220px',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      borderRadius: '15px',
      padding: '25px',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <h3 style={{ marginBottom: '10px' }}>
        Lazy Loaded Performance Chart
      </h3>
      <p>
        This chart component is dynamically loaded using React.lazy
        to reduce initial bundle size.
      </p>
    </div>
  );
};

export default HeavyChart;