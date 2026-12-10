import './style.css'

const locationForm = document.querySelector('#location-form')
const location = document.querySelector('#location')
const locationPoint = document.querySelector('#location-point')
const currentTemp = document.querySelector('#current-temp')
const currentConditions = document.querySelector('#current-conditions')
const feelsLike = document.querySelector('#feels-like')
const humidity = document.querySelector('#humidity')
const conditions = document.querySelector('#conditions')
const todayMinmax = document.querySelector('#today-minmax')
const tempMin = document.querySelector('#temp-min')
const tempMax = document.querySelector('#temp-max')
const unitToggle = document.querySelector('#unit-toggle')
const errorMessage = document.querySelector('#error-message');
const loadingMessage = document.querySelector('#loading-message');
let currentWeather = null
let currentUnit = 'C'

async function fetchWeather(location) {
    try {
        location = encodeURIComponent(location)
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=current,days`)
        if(!response.ok) {
            throw new Error('Fetching Error')
        }
        const data = await response.json()
        return data;
    } catch(error) {
        throw error
    }
}

function processWeatherData(data) {
    const location = data.resolvedAddress;
    const timezone = data.timezone;
    const current = {
        temp: data.currentConditions.temp,
        feelslike: data.currentConditions.feelslike,
        humidity: data.currentConditions.humidity,
        conditions: data.currentConditions.conditions,
        icon: data.currentConditions.icon
    }; // Current weather properties
    const today = {
        tempmax: data.days[0].tempmax,
        tempmin: data.days[0].tempmin,
        conditions: data.days[0].conditions,
        icon: data.days[0].icon
    }; // Today's forecast properties
    return {
        location,
        timezone,
        current,
        today
    }
}

function displayWeather(weather) {
    locationPoint.textContent = weather.location;
    currentTemp.textContent = `${formatTemperature(weather.current.temp)}°${currentUnit}`;
    feelsLike.textContent = `Feels like: ${formatTemperature(weather.current.feelslike)}°${currentUnit}`;
    humidity.textContent = `Humidity: ${weather.current.humidity}%`;
    conditions.textContent = `Conditions: ${weather.current.conditions}`;
    tempMin.textContent = `Low: ${formatTemperature(weather.today.tempmin)}°${currentUnit}`;
    tempMax.textContent = `High: ${formatTemperature(weather.today.tempmax)}°${currentUnit}`;
}

function convertToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function formatTemperature(temperature) {
    if (currentUnit === 'F') {
        return convertToFahrenheit(temperature)
    }
    return temperature;
}

unitToggle.addEventListener('click', (event) => {
    event.preventDefault();
    if (currentUnit === 'C') {
        currentUnit = 'F';
        unitToggle.textContent = 'Switch to °C';
    } else {
        currentUnit = 'C';
        unitToggle.textContent = 'Switch to °F';
    }
    if (currentWeather !== null) displayWeather(currentWeather)
})

locationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    errorMessage.textContent = '';
    loadingMessage.textContent = 'Loading weather...';
    fetchWeather(location.value)
        .then(data => processWeatherData(data))
        .then(data => {
            currentWeather = data
            displayWeather(currentWeather)
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
            errorMessage.textContent = 'Unable to retrieve weather. Please check the location and try again.';
        })
        .finally(() => {
            loadingMessage.textContent = '';
        })
})