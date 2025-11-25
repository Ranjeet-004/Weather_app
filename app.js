async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("weatherResult");

    if (!city) {
        result.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const apiKey = "AIzaSyBcWcwAsFQBDfflLvyMW9xzwwauPrpuf64";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod == "404") {
            result.innerHTML = "<p>City not found.</p>";
            return;
        }

        const icon = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;

        result.innerHTML = `
            <img src="${icon}" alt="Weather Icon">
            <div class="temp">${Math.round(data.main.temp)}°C</div>
            <div class="desc">${data.weather[0].description}</div>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        result.innerHTML = "<p>Error fetching weather data.</p>";
    }
}
