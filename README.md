# Weather Application

A React.js weather application that provides real-time weather information based on user-searched city names.

## Features

- Search weather by city name
- Display temperature, humidity, condition, and wind speed
- Loading state during API calls
- Error handling for invalid city names

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Get your API key from [WeatherAPI.com](https://www.weatherapi.com/)

3. Create a `.env` file in the root directory:
   ```
   REACT_APP_WEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm start
   ```

The app will run on `http://localhost:3000`

## API

This application uses the WeatherAPI.com API:
- Endpoint: `https://api.weatherapi.com/v1/current.json`
- Parameters: `key` (API key) and `q` (city name)

## Running Tests

To run the assessment script:
```bash
chmod +x run_assessment.sh
./run_assessment.sh
```

Make sure to create `submit.txt` with your deployed URL before running the assessment.
