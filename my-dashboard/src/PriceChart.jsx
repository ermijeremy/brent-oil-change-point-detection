import { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import './PriceChart.css';

export default function PriceChart() {
  const [priceData, setPriceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/prices');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();

        const formattedData = data.map(item => ({
          date: new Date(item.Date),
          price: parseFloat(item.Price)
        }));
        
        setPriceData(formattedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const plotData = [{
    x: priceData.map(d => d.date),
    y: priceData.map(d => d.price),
    type: 'scatter',
    mode: 'lines+markers',
    marker: { color: '#646cff' },
    line: { shape: 'spline', width: 2 },
    hovertemplate: 'Date: %{x|%Y-%m-%d}<br>Price: $%{y:.2f}<extra></extra>',
  }];

  const layout = {
    title: 'Brent Oil Price Trends',
    plot_bgcolor: '#1a1a1a',
    paper_bgcolor: '#1a1a1a',
    font: { color: 'white' },
    xaxis: {
      title: 'Date',
      gridcolor: '#444',
      linecolor: '#666',
      zerolinecolor: '#444',
    },
    yaxis: {
      title: 'Price (USD)',
      gridcolor: '#444',
      linecolor: '#666',
      zerolinecolor: '#444',
    },
    margin: { t: 40, r: 30, b: 60, l: 60 },
    hovermode: 'closest',
    showlegend: false,
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    scrollZoom: true,
  };

  if (loading) return <div className="loading">Loading price data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="chart-container">
      <h2>Price Trends</h2>
      <Plot
        data={plotData}
        layout={layout}
        config={config}
        style={{ width: '100%', height: '500px' }}
      />
    </div>
  );
}