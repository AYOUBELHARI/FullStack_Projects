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
        console.error(`Error: ${error}`)
    }
}

fetchWeather('Rabat, Morocco')