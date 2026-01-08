import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from backend
    fetch('/api')
      .then(response => response.json())
      .then(data => {
        setMessage(data.message);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setMessage('Error connecting to backend');
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sentient LifeOS</h1>
        <p>MERN Stack Application</p>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <p className="backend-message">{message}</p>
        )}
      </header>
    </div>
  );
}

export default App;
