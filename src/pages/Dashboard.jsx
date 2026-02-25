import React, { Suspense, lazy } from 'react';

const HeavyChart = lazy(() => import('../components/HeavyChart'));

const StatCard = ({ title, value, gradient }) => (
  <div style={{
    background: gradient,
    padding: '25px',
    borderRadius: '16px',
    color: 'white',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
    transition: 'transform 0.2s ease',
  }}>
    <h4 style={{ margin: 0, fontWeight: '400', opacity: 0.9 }}>
      {title}
    </h4>
    <h2 style={{ marginTop: '10px', fontSize: '28px' }}>
      {value}
    </h2>
  </div>
);

const Dashboard = () => {
  return (
    <div style={{
      animation: 'fadeIn 0.4s ease'
    }}>

      {/* Header Section */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{
          fontSize: '40px',
          fontWeight: '700',
          marginBottom: '10px'
        }}>
          Performance Dashboard
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Monitor system optimization techniques including virtualization,
          memoization, lazy loading, and bundle performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <StatCard
          title="Total Products"
          value="2000+"
          gradient="linear-gradient(135deg, #3b82f6, #6366f1)"
        />
        <StatCard
          title="Lazy Components"
          value="Enabled"
          gradient="linear-gradient(135deg, #10b981, #059669)"
        />
        <StatCard
          title="Render Optimization"
          value="Active"
          gradient="linear-gradient(135deg, #f59e0b, #f97316)"
        />
        <StatCard
          title="Bundle Optimization"
          value="Analyzed"
          gradient="linear-gradient(135deg, #ef4444, #dc2626)"
        />
      </div>

      {/* Analytics Section */}
      <div style={{
        background: 'white',
        padding: '30px',
        borderRadius: '20px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
        marginBottom: '40px'
      }}>
        <h3 style={{ marginBottom: '20px' }}>
          Performance Analytics (Lazy Loaded)
        </h3>

        <Suspense fallback={<div>Loading Chart...</div>}>
          <HeavyChart />
        </Suspense>
      </div>

      {/* Optimization Info Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px'
      }}>
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
        }}>
          <h3>Image Optimization</h3>
          <p style={{ color: '#6b7280' }}>
            Images are lazy loaded using native browser loading="lazy"
            to improve initial load performance.
          </p>
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="Optimized"
            loading="lazy"
            style={{
              width: '100%',
              borderRadius: '15px',
              marginTop: '15px'
            }}
          />
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
        }}>
          <h3>Optimization Techniques Used</h3>
          <ul style={{ color: '#6b7280', lineHeight: '28px' }}>
            <li>✔ React.memo for component memoization</li>
            <li>✔ useMemo for expensive filtering</li>
            <li>✔ useCallback for stable functions</li>
            <li>✔ React.lazy & Suspense for code splitting</li>
            <li>✔ react-virtuoso for list virtualization</li>
            <li>✔ Rollup visualizer for bundle analysis</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;