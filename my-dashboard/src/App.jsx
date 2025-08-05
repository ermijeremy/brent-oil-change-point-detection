import { useState } from 'react';
import PriceChart from './priceChart';
import EventAnalysis from './EventAnalysis';
import CorrelationChart from './CorrelationChart';
import './App.css'

function App() {
  const [tab, setTab] = useState('price');

  return (
    <div className='main'>
      <div className="dashboard-header">
        <h1>Brent Oil Price Analysis Dashboard</h1>
      </div>

      <div className="nav-buttons">
        <button 
          onClick={() => setTab('price')}
          className={tab === 'price' ? 'active' : ''}
        >
          Price Trends
        </button>
        <button 
          onClick={() => setTab('event')}
          className={tab === 'event' ? 'active' : ''}
        >
          Event Analysis
        </button>
        <button 
          onClick={() => setTab('correlation')}
          className={tab === 'correlation' ? 'active' : ''}
        >
          Correlation
        </button>
      </div>

      {tab === 'price' && <PriceChart />}
      {tab === 'event' && <EventAnalysis />}
      {tab === 'correlation' && <CorrelationChart />}
    </div>
  );
}

export default App;
