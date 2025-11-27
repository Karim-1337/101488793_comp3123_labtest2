import './WeatherCard.css'

function WeatherCard({ weatherData }) {
  if (!weatherData) return null

  const {
    name,
    sys,
    main,
    weather,
    wind,
    visibility,
    dt
  } = weatherData

  const weatherIcon = weather[0]?.icon || '01d'
  const weatherDescription = weather[0]?.description || 'N/A'
  const weatherMain = weather[0]?.main || 'N/A'
  const temperature = Math.round(main.temp)
  const feelsLike = Math.round(main.feels_like)
  const tempMin = Math.round(main.temp_min)
  const tempMax = Math.round(main.temp_max)
  const humidity = main.humidity
  const pressure = main.pressure
  const windSpeed = Math.round(wind.speed * 3.6) // Convert m/s to km/h
  const windDirection = wind.deg || 0
  const visibilityKm = (visibility / 1000).toFixed(1)

  // Format date
  const date = new Date(dt * 1000)
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December']
  const dayName = dayNames[date.getDay()]
  const monthName = monthNames[date.getMonth()]
  const day = date.getDate()
  const formattedDate = `${dayName}, ${monthName} ${day}${getOrdinalSuffix(day)}`

  function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th'
    switch (day % 10) {
      case 1: return 'st'
      case 2: return 'nd'
      case 3: return 'rd'
      default: return 'th'
    }
  }

  // Get wind direction
  const getWindDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    return directions[Math.round(deg / 45) % 8]
  }

  return (
    <div className="weather-card">
      <div className="weather-main">
        <div className="weather-left">
          <div className="weather-header">
            <h2 className="weather-day">{dayName}</h2>
            <p className="weather-date">{formattedDate}</p>
          </div>
          
          <div className="weather-location">
            <span className="location-icon">📍</span>
            <span className="location-name">
              {name}{sys.country ? `, ${sys.country}` : ''}
            </span>
          </div>

          <div className="weather-temp-container">
            <div className="weather-icon-container">
              <img 
                src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
                alt={weatherDescription}
                className="weather-icon"
              />
            </div>
            <div className="weather-temp-info">
              <div className="weather-temp">{temperature}°C</div>
              <div className="weather-condition">{weatherMain}</div>
              <div className="weather-description">{weatherDescription}</div>
            </div>
          </div>
        </div>

        <div className="weather-right">
          <div className="weather-details">
            <div className="detail-section">
              <h3 className="detail-title">Weather Details</h3>
              
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Feels Like</span>
                  <span className="detail-value">{feelsLike}°C</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Min Temp</span>
                  <span className="detail-value">{tempMin}°C</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Max Temp</span>
                  <span className="detail-value">{tempMax}°C</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{humidity}%</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">{windSpeed} km/h</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Wind Direction</span>
                  <span className="detail-value">{getWindDirection(windDirection)}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Air Pressure</span>
                  <span className="detail-value">{pressure} mb</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Visibility</span>
                  <span className="detail-value">{visibilityKm} km</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard

