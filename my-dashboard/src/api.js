const API_BASE = 'http://localhost:8000';

export async function fetchPrices() {
  const response = await fetch(`${API_BASE}/prices`);
  if (!response.ok) {
    throw new Error('Failed to fetch prices');
  }
  return response.json();
}

export async function fetchEvents() {
  const response = await fetch(`${API_BASE}/events`);
  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }
  return response.json();
}

export async function fetchCorrelations() {
  const response = await fetch(`${API_BASE}/correlation`);
  if (!response.ok) {
    throw new Error('Failed to fetch correlations');
  }
  return response.json();
}