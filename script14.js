const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("city").value;
    const weatherCard = document.getElementById("weather-card");
    const loading = document.getElementById("loading");

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    loading.innerHTML = "Loading...";
    weatherCard.innerHTML = "";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid={API key}`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        loading.innerHTML = "";

        weatherCard.innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>

            <img src="${data.current.condition.icon}" alt="Weather Icon">

            <h3>${data.current.temp_c} °C</h3>

            <p><strong>${data.current.condition.text}</strong></p>

            <p>Humidity: ${data.current.humidity}%</p>

            <p>Wind Speed: ${data.current.wind_kph} km/h</p>
        `;

    } catch(error){

        loading.innerHTML = "";
        weatherCard.innerHTML = `
            <p style="color:red;">${error.message}</p>
        `;
    }
}