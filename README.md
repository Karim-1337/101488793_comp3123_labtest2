# Weather Forecast App

**Student ID:** 101488793  
**Course:** COMP 3123 - Full Stack Development 1  
**Project Name:** 101488793_comp3123_labtest2  
**Author:** Karim Karabayev  
**Live Demo:** https://101488793-comp3123-labtest2.vercel.app/

## Project Description

This is a weather app I made with React. You can search for any city and see the weather. It shows temperature, weather condition, humidity, wind speed, and other stuff.

## Setup Steps

1. Open the project folder in terminal
2. Install dependencies: npm install
3. Create a `.env` file in the root folder
4. Add your OpenWeatherMap API key to the `.env` file:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```
5. Start the app:
   ```
   npm run dev
   ```
6. Open your browser and go to the URL shown (usually http://localhost:5173)

## API Used

I used the **OpenWeatherMap API** to get weather data.

- Website: https://openweathermap.org/api
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- You need a free API key from their website

Example API call:
```
https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_API_KEY&units=metric
```

The app shows information like:
- City name and country
- Current temperature
- Weather description (sunny, cloudy, etc.)
- Weather icon
- Humidity, wind speed, pressure, visibility
- Min and max temperature

## Notes and Assumptions

- You need your own OpenWeatherMap API key (it's free to sign up)
- The app starts with Toronto as default city
- Temperatures are shown in Celsius
- Wind speed is converted from m/s to km/h
- If a city is not found, an error message will show
- The app works on desktop and mobile

## What I Used

- React
- Vite
- OpenWeatherMap API
- CSS

## What It Does

- You can search for any city
- Shows weather information
- Has weather icons
- Works on phone and computer

## Screenshots

### Main Page - Toronto Weather
![Main Page](./screenshots/toronto-weather.png)


### Search Functionality - New York
![New York Search](./screenshots/newyork-weather.png)


### Error Handling
![Error Handling](./screenshots/error-handling.png)

### Tokyo Weather
![Tokyo Weather](./screenshots/tokyo-weather.png)


