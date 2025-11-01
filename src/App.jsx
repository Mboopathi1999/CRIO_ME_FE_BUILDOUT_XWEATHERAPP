import React, { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'ff722de6756c4a2dbde115404250111';
  const API_URL = 'https://api.weatherapi.com/v1/current.json';

  const handleSearch = async () => {
    if (!city.trim()) {
      return;
    }

    setLoading(true);
    setWeatherData(null);

    try {
      const response = await fetch(`${API_URL}?key=${API_KEY}&q=${encodeURIComponent(city.trim())}`);

      // Check if response is ok before parsing JSON
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        throw new Error('Failed to fetch weather data');
      }

      // Validate response data structure
      if (!data || !data.current || typeof data.current.temp_c === 'undefined') {
        throw new Error('Failed to fetch weather data');
      }

      setWeatherData({
        temperature: data.current.temp_c,
        humidity: data.current.humidity,
        condition: data.current.condition.text,
        windSpeed: data.current.wind_kph
      });
    } catch (error) {
      // Clear weather data on error
      setWeatherData(null);
      // Ensure alert is shown for any error
      alert('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="App">
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && (
        <p>Loading data...</p>
      )}

      {weatherData && !loading && (
        <div className="weather-cards">
          <div className="weather-card">
            <h3>Temperature</h3>
            <p>{weatherData.temperature}°C</p>
          </div>
          <div className="weather-card">
            <h3>Humidity</h3>
            <p>{weatherData.humidity}%</p>
          </div>
          <div className="weather-card">
            <h3>Condition</h3>
            <p>{weatherData.condition}</p>
          </div>
          <div className="weather-card">
            <h3>Wind Speed</h3>
            <p>{weatherData.windSpeed} kph</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
