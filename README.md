# Weather Forecast App - Lab Test 2

**Student ID:** 101488793  
**Course:** COMP 3123 - Full Stack Development I  
**Project Name:** 101488793_comp3123_labtest2

## 📋 Project Description

A modern, user-friendly React weather application that displays real-time weather information for any city worldwide. The app fetches data from the OpenWeatherMap API and presents it in an intuitive, visually appealing interface with weather icons, detailed metrics, and responsive design.

## 🌟 Features

- **Real-time Weather Data**: Fetch current weather information for any city
- **Search Functionality**: Dynamic city search with real-time updates
- **Weather Icons**: Visual weather icons from OpenWeatherMap API
- **Comprehensive Details**: Display temperature, humidity, wind speed, pressure, visibility, and more
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Beautiful gradient backgrounds, smooth animations, and intuitive layout
- **Error Handling**: User-friendly error messages for invalid cities or API issues

## 🛠️ Technology Stack

- **React 19.2.0**: Modern React with Hooks
- **Vite 7.2.4**: Fast build tool and development server
- **OpenWeatherMap API**: Free weather data API
- **CSS3**: Modern styling with gradients, animations, and responsive design

## 📦 Project Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation Steps

1. **Clone or download the repository**
   ```bash
   cd 101488793_comp3123_labtest2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env` file in the root directory
   - Add your OpenWeatherMap API key:
     ```
     VITE_WEATHER_API_KEY=your_api_key_here
     ```
   - You can get a free API key from: https://openweathermap.org/api

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 🔌 API Integration

### API Used
**OpenWeatherMap API** - Current Weather Data endpoint

- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Documentation**: https://openweathermap.org/current
- **API Key**: Required (free tier available)

### API Endpoint Example
```
GET https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_API_KEY&units=metric
```

### Sample Response Fields Used
- `name`: City name
- `sys.country`: Country code
- `main.temp`: Current temperature
- `main.feels_like`: Feels like temperature
- `main.temp_min`: Minimum temperature
- `main.temp_max`: Maximum temperature
- `main.humidity`: Humidity percentage
- `main.pressure`: Atmospheric pressure
- `weather[0].main`: Weather condition (Clear, Clouds, Rain, etc.)
- `weather[0].description`: Detailed weather description
- `weather[0].icon`: Weather icon code
- `wind.speed`: Wind speed
- `wind.deg`: Wind direction
- `visibility`: Visibility in meters

## 🎨 React Features Implemented

### Hooks Used
- **useState**: Managing weather data, loading state, error state, and city search
- **useEffect**: Fetching weather data on component mount and when city changes

### Components
- **App.jsx**: Main application component with API integration and state management
- **WeatherCard.jsx**: Displays weather information with props for weather data
- **SearchBar.jsx**: Search input component with form handling

### Props
- Weather data passed from App to WeatherCard component
- Search handler passed from App to SearchBar component

## 📱 UI/UX Features

- **Weather Icons**: Dynamic icons from OpenWeatherMap (`https://openweathermap.org/img/wn/{icon}@2x.png`)
- **Gradient Backgrounds**: Modern purple gradient theme
- **Responsive Grid Layout**: Adapts to different screen sizes
- **Smooth Animations**: Fade-in effects and hover transitions
- **Loading States**: Spinner animation during API calls
- **Error Handling**: Clear error messages for users
- **Typography**: Modern font stack with proper hierarchy

## 📸 Screenshots

*Note: Screenshots will be added after deployment. The app includes:*
- Main weather display with current conditions
- Search functionality
- Detailed weather metrics
- Responsive mobile view
- Error handling display

## 🚀 Deployment

### Hosting Platforms
The app can be deployed on:
- **Vercel**: https://vercel.com
- **Railway**: https://railway.app
- **Render**: https://render.com

### Deployment Steps (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable `VITE_WEATHER_API_KEY`
4. Deploy

## 📝 Notes & Assumptions

- **API Key**: Users must provide their own OpenWeatherMap API key
- **Default City**: App loads with Toronto as the default city
- **Temperature Units**: Displayed in Celsius (metric)
- **Wind Speed**: Converted from m/s to km/h for better readability
- **Error Handling**: Handles 404 (city not found) and 401 (invalid API key) errors
- **Responsive Design**: Mobile-first approach with breakpoints at 968px and 480px

## 🔗 References

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [OpenWeatherMap Weather Conditions](https://openweathermap.org/weather-conditions)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)

## 👤 Author

**Student ID:** 101488793  
**Course:** COMP 3123 - Full Stack Development I

## 📄 License

This project is created for educational purposes as part of COMP 3123 Lab Test 2.

---

**GitHub Repository:** [Link will be added after GitHub push]  
**Live Demo:** [Link will be added after deployment]
