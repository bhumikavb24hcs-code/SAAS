const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperture = document.querySelector('.temperture');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not_found = document.querySelector('.location-not-found');

const weather_body =document.querySelector('.weather-body');
async function checkWeather(city){
    const api_key = "f9cad019a21d73f97316e89fbdb32b8d";
    const url ='https://api.openweathermap.org/data/2.5/weather?id=${city}&appid=${api_key}';
   
    const weather_data = awaitfetch('${url}').then(response => response.json());

    if(weather_data.cod === '404'){
        location_not_found.Style.display = "none";
        weather_body.style.display = "none";
        console.log("error");
        return;
    }
    location_not_found.Style.display = "flex"
    weather_body.style.display = "flex";
    temperture.innerHTML = '${Math.round(weather_data. main.temp - 273.15)}°C';
    description.innerHTML = '${weather_data.weather[0].description}';

    humidity.innerHTML = '${weather_data.main.humidity}%';
    wind_speed.innerHTML = '${weather_data.wind.speed}Km/H';

    switch(weather_data.weather[0].main){
        case 'Cloud':
            weather_img.src = "/climate/cloud.png";
            break;
        case 'Sun':
            weather_img.src = "/climate/sun.png";
            break;
         case 'Rain':
            weather_img.src = "/climate/rain.png";
            break;
         case 'Mist':
            weather_img.src = "/climate/mist.png";
            break;
         case 'Snow':
            weather_img.src = "/climate/snow.png";
            break;
                
                    
            
    }


    console.log(weather_data);

}

searchBtn.addEventListener('click', ()=>{
    checkWeather
})
