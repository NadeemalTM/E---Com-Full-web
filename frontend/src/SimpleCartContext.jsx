import React, { createContext, useContext, useState } from 'react';

const SimpleCartContext = createContext();

export const SimpleCartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [itemCount, setItemCount] = useState(0);

  const addToCart = (item) => {
    setItems(prev => [...prev, item]);
    setItemCount(prev => prev + 1);
  };

  const removeFromCart = (itemId) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
    setItemCount(prev => Math.max(0, prev - 1));
  };

  return (
    <SimpleCartContext.Provider value={{
      items,
      itemCount,
      addToCart,
      removeFromCart
    }}>
      {children}
    </SimpleCartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(SimpleCartContext);
  if (!context) {
    throw new Error('useCart must be used within a SimpleCartProvider');
  }
  return context;
};
