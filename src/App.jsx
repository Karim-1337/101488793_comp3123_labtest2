import { useState, useEffect } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard'
import SearchBar from './components/SearchBar'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [city, setCity] = useState('Toronto')

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'YOUR_API_KEY_HERE'
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather'

  useEffect(() => {
    const fetchWeatherData = async (cityName) => {
      if (!cityName.trim()) return
      
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(
          `${API_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
        )
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('City not found. Please check the city name and try again.')
          } else if (response.status === 401) {
            throw new Error('Invalid API key. Please check your API key configuration.')
          } else {
            throw new Error('Failed to fetch weather data. Please try again later.')
          }
        }
        
        const data = await response.json()
        setWeatherData(data)
      } catch (err) {
        if (err.message.includes('fetch') || err.message.includes('Failed')) {
          setError('Network error. Please check your internet connection and try again.')
        } else {
          setError(err.message)
        }
        setWeatherData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeatherData(city)
  }, [city])

  const handleSearch = (searchCity) => {
    if (searchCity && searchCity.trim()) {
      setCity(searchCity.trim())
    }
  }

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-weather">Weather</span>
            <span className="title-forecast">Forecast</span>
          </h1>
          <p className="app-subtitle">Get real-time weather information for any city</p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">⚠️ {error}</p>
          </div>
        )}

        {weatherData && !loading && !error && (
          <WeatherCard weatherData={weatherData} />
        )}

        {!weatherData && !loading && !error && (
          <div className="welcome-message">
            <p>Enter a city name above to get started!</p>
          </div>
        )}

        <footer className="app-footer">
          <p>Created by <span className="author-name">Karim Karabayev</span></p>
        </footer>
      </div>
    </div>
  )
}

export default App
