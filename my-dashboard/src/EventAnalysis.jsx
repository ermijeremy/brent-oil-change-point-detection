import { useEffect, useState } from 'react';
import './EventAnalysis.css';

export default function EventAnalysis() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/events');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading events data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="event-analysis">
      <h2>Major Events Impacting Oil Market</h2>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Month</th>
            <th>Event</th>
            <th>Impact</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={index}>
              <td>{event.Year}</td>
              <td>{event.Month}</td>
              <td>{event.Event}</td>
              <td>{event["Impact on Oil Market"]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}