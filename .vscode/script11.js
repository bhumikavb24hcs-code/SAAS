const apiKey = "49187df24aae4683a9691131262505";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");
const weatherBox = document.getElementById("weatherBox");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {

    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            alert("City not found");
            return;
        }

        cityName.textContent = `${data.location.name}, ${data.location.country}`;

        temperature.textContent = `${data.current.temp_c}°C`;

        condition.textContent = data.current.condition.text;

        weatherIcon.src = `https:${data.current.condition.icon}`;

        weatherBox.style.display = "block";

    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }
}