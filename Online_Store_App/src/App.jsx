import React, { useState } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';

function App() {
  const [currentView, setCurrentView] = useState('List');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('Detail');
  };

  const handleBack = () => {
    setCurrentView('List');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: 'white' }}>
      {currentView === 'List' ? (
        <ProductList onProductClick={handleProductClick} />
      ) : (
        <ProductDetail productId={selectedProductId} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;