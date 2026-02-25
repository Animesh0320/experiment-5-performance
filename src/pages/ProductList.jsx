import React, { useState, useMemo, useCallback } from 'react';
import { Virtuoso } from 'react-virtuoso';
import SearchBox from '../components/SearchBox';
import ExpensiveItem from '../components/ExpensiveItem';
import { generateProducts } from '../utils';

const allProducts = generateProducts(2000);

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = useCallback((query) => {
    setSearchTerm(query);
  }, []);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }}>
      <h1 style={{ marginBottom: '10px' }}>Product Management</h1>
      <p style={{ color: '#6b7280', marginBottom: '25px' }}>
        Virtualized rendering of 2000+ products.
      </p>

      <div style={{
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        padding: '25px'
      }}>
        <SearchBox onSearch={handleSearch} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          padding: '12px 20px',
          background: '#f3f4f6',
          borderRadius: '10px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          <div>Product Name</div>
          <div>Price</div>
          <div>Category</div>
        </div>

        <div style={{
          height: '500px',
          borderRadius: '10px',
          overflow: 'hidden',
          border: '1px solid #e5e7eb'
        }}>
          <Virtuoso
            style={{ height: '100%' }}
            totalCount={filteredProducts.length}
            itemContent={(index) => {
              const product = filteredProducts[index];
              if (!product) return null;

              return (
                <ExpensiveItem
                  data={product}
                  style={{ height: '60px' }}
                />
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductList;