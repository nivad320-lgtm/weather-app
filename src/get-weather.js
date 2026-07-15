async function getWeather(city) {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=Y427UT4F56ZWY64RPM7RW3BVC`)
    const weatherData = await response.json();
    const currentWeather = await weatherData.currentConditions.temp;
    const currentCondition = await weatherData.currentConditions.icon;
    console.log(currentCondition);

    let weather = {
        city: city,
        temperature: currentWeather,
        condition: currentCondition,
    };
    return weather;

}

export default getWeather;