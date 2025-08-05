import { useEffect, useState } from 'react';
import './CorrelationChart.css';

export default function CorrelationChart() {
  const [correlations, setCorrelations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/correlation');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setCorrelations(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading correlation data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="correlation-container">
      <h2>Detected Breakpoints & Related Events</h2>
      <div className="correlation-grid">
        {correlations.map((correlation, index) => (
          <div key={index} className="correlation-card">
            <div className="change-point-header">
              <h3>Change Point {index + 1}</h3>
              <span className="confidence-badge">{correlation.confidence}</span>
            </div>
            <p className="change-point-date">{correlation.change_point_date}</p>
            <p className="price-movement">{correlation.price_movement}</p>
            
            <div className="related-events">
              <h4>Related Events:</h4>
              <ul>
                {correlation.related_events.map((event, idx) => (
                  <li key={idx}>
                    <strong>{event.event}</strong> ({event.date})<br/>
                    {event.impact} <em>({event.time_relation})</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}