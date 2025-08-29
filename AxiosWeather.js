// App.js
import React, { useState } from 'react';
import axios from 'axios';
import './W.css'

function App() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // API keys (in a real app, these would be stored securely)
  const WEATHER_API_KEY = 'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}';
  const PIXABAY_API_KEY = 'https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid={API key}';

  const fetchData = async () => {
    if (!location.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Fetch weather data
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${WEATHER_API_KEY}&units=metric`
      );
      
      setWeatherData(weatherResponse.data);
      
      // Fetch images based on location
      const imageResponse = await axios.get(
        `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(location)}&image_type=photo&per_page=9`
      );
      
      setImages(imageResponse.data.hits);
    } catch (err) {
      setError('Failed to fetch data. Please check the location and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchData();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather & Image Explorer</h1>
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter a city name..."
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </header>

      <main className="main-content">
        {error && <div className="error-message">{error}</div>}
        
        {weatherData && (
          <div className="weather-section">
            <h2>Weather in {weatherData.name}, {weatherData.sys.country}</h2>
            <div className="weather-card">
              <div className="weather-main">
                <img 
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                  alt={weatherData.weather[0].description}
                />
                <div className="temperature">{Math.round(weatherData.main.temp)}°C</div>
              </div>
              <div className="weather-details">
                <p>Feels like: {Math.round(weatherData.main.feels_like)}°C</p>
                <p>Humidity: {weatherData.main.humidity}%</p>
                <p>Wind: {weatherData.wind.speed} m/s</p>
                <p>Condition: {weatherData.weather[0].main}</p>
              </div>
            </div>
          </div>
        )}

        {images.length > 0 && (
          <div className="images-section">
            <h2>Images of {location}</h2>
            <div className="image-gallery">
              {images.map((image) => (
                <div key={image.id} className="image-item">
                  <img src={image.webformatURL} alt={image.tags} />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;