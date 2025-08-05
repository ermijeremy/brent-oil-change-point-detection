import { useState } from 'react';

const Tabs = ({ onTabChange }) => {
  const [active, setActive] = useState('price');

  const handleTab = (tab) => {
    setActive(tab);
    onTabChange(tab);
  };

  return (
    <div className="flex justify-center mt-6 space-x-4">
      {['price', 'event', 'correlation'].map(tab => (
        <button
          key={tab}
          onClick={() => handleTab(tab)}
          className={`px-4 py-2 rounded ${active === tab ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          {tab === 'price' && 'Price Trends'}
          {tab === 'event' && 'Event Analysis'}
          {tab === 'correlation' && 'Correlation'}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
