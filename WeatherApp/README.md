# Weather App

A responsive weather application that allows users to search for a city and view its current weather conditions and daily temperature range.

## Features

- Search for weather information by city.
- Display current temperature, feels-like temperature, humidity, and weather conditions.
- Display today's minimum and maximum temperatures.
- Switch between Celsius (°C) and Fahrenheit (°F).
- Loading feedback while retrieving weather data.
- Error handling for unsuccessful requests.
- Responsive layout for different screen sizes.

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- Visual Crossing Weather API
- Webpack

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/AYOUBELHARI/Weather-App.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Weather-App
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

To generate a production build, run:

```bash
npm run build
```

The production files will be generated in the `dist` directory.

## API

Weather data is retrieved from the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api).

Weather data provided by [Visual Crossing Weather](https://www.visualcrossing.com/).

## What I Learned

- Working with asynchronous JavaScript using `async/await` and Promises.
- Fetching and processing data from an external API.
- Handling HTTP errors and failed requests.
- Dynamically updating the DOM.
- Converting temperatures between Celsius and Fahrenheit.
- Using Webpack to bundle application assets.
- Building a responsive user interface.

## Live Demo

[View Live Site](https://ayoubelhari.github.io/Weather-App/)