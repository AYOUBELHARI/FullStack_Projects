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

const locationForm = document.querySelector('#location-form')
const location = document.querySelector('#location')
locationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    fetchWeather(location.value)
        .then(data => processWeatherData(data))
        .then(data => console.log(data))
        .catch(error => console.log(error))
})