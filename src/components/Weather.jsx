
import React, { useState } from 'react'
import axios from 'axios'

function Weather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY

  const getWeather = async (e) => {
    e.preventDefault()

    if (!city.trim()) {
      setError('Please enter a city name.')
      return
    }

    if (!API_KEY) {
      setError('Weather API key is missing. Check your .env file.')
      return
    }

    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      )

      setWeather(response.data)
    } catch (err) {
      if (err.response?.status === 404) {
        setError('City not found. Please enter a valid city name.')
      } else if (err.response?.status === 401) {
        setError('Invalid API key or API key not activated.')
      } else {
        setError('Unable to fetch weather. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="weather-container">
      <header className="weather-header">
        <h1>Weather Report</h1>
        <p>Check real-time weather conditions in any city.</p>
      </header>

      <form className="search-form" onSubmit={getWeather}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {weather && (
        <section className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />

          <h3>{Math.round(weather.main.temp)}°C</h3>

          <p className="description">
            {weather.weather[0].description}
          </p>

          <div className="weather-details">
            <div>
              <span>Feels Like</span>
              <strong>{Math.round(weather.main.feels_like)}°C</strong>
            </div>

            <div>
              <span>Humidity</span>
              <strong>{weather.main.humidity}%</strong>
            </div>

            <div>
              <span>Wind Speed</span>
              <strong>{weather.wind.speed} m/s</strong>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export default Weather
