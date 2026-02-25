import React from 'react';

const ExpensiveItem = ({ data, style }) => {
  return (
    <div style={{
      ...style,
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr',
      alignItems: 'center',
      padding: '14px 20px',
      borderBottom: '1px solid #e5e7eb',
      background: 'white'
    }}>
      <div style={{ fontWeight: '600', color: '#111827' }}>
        {data.name}
      </div>

      <div style={{ color: '#2563eb', fontWeight: '600' }}>
        ${data.price}
      </div>

      <div style={{
        background: '#e0f2fe',
        color: '#0369a1',
        padding: '5px 10px',
        borderRadius: '8px',
        fontSize: '12px',
        width: 'fit-content'
      }}>
        {data.category}
      </div>
    </div>
  );
};

export default React.memo(ExpensiveItem);