# Setup Guide for Weather App

## Quick Start

1. **Get a Free WeatherAPI Key**:
   - Go to https://www.weatherapi.com/
   - Click "Sign Up" (free account, no credit card required)
   - After signup, go to "My Account" → "API Key"
   - Copy your API key

2. **Set Up Environment Variable**:
   ```bash
   echo "REACT_APP_WEATHER_API_KEY=your_actual_api_key_here" > .env
   ```
   Replace `your_actual_api_key_here` with your actual API key from WeatherAPI.

3. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

4. **Start the Development Server**:
   ```bash
   npm start
   ```
   The app will open at http://localhost:3000

5. **Run Assessment Tests**:
   ```bash
   chmod +x run_assessment.sh
   ./run_assessment.sh
   ```

## Note
- The `submit.txt` file is already configured for local testing (http://localhost:3000)
- Make sure the React development server is running before running the assessment
- All test cases should pass once you have a valid API key configured
