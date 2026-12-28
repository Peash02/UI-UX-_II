import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const CITIES = {
  Mangaluru: { lat: 12.9141, lon: 74.8560 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  Mumbai: { lat: 19.0760, lon: 72.8777 },
 'Fairbanks,Alaska': { lat: 64.8378, lon: -147.7164 },
};

export default function App() {
  const [city, setCity] = useState('Mangaluru');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  setLoading(true);
  const { lat, lon } = CITIES[city];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  fetch(url)
    .then((response) =>{
      if(!response.ok){
        throw new Error("Network Response was not ok.");
      }
      return response.json();
    })
    .then((data) => {
      setWeather(data.current_weather);
      setLoading(false);
    })
    .catch((error) => {
      console.error('Error fetching weather:', error);
      setWeather(null);
      setLoading(false);
    });
}, [city]);

return (
  <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
    <h1>Simple Weather App</h1>

    {/* City Selector */}
    <select
      value={city}
      onChange={(e) => setCity(e.target.value)}
      style={{ padding: '8px', fontSize: '16px', marginBottom: '20px' }}
    >
      {Object.keys(CITIES).map((cityName) => (
        <option key={cityName} value={cityName}>
          {cityName}
        </option>
      ))}
    </select>

    {/* Conditional Rendering based on Loading state */}
    {loading ? (
      <p>Loading weather...</p>
    ) : weather ? (
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', maxWidth: '300px', margin: '0 auto' }}>
        <h2>{city}</h2>
        <p style={{ fontSize: '32px', margin: '10px 0' }}>{weather.temperature}°C</p>
        <p>Wind Speed: {weather.windspeed} km/h</p>
      </div>
    ) : (
      <p>Could not load weather data.</p>
    )}
  </div>
);
}

