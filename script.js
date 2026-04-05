const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?q=";

const btn = document.querySelector(".search button");
const input = document.querySelector(".search input");
const weatherShow = document.querySelector(".weather");
const card = document.querySelector(".card");
const tempShow = document.querySelector(".temp");
const humidityShow = document.querySelector(".humidity");
const windShow = document.querySelector(".wind");
const city = document.querySelector(".city");

const weatherMap = {
    Clear: "img/clear.jpg",
    Clouds: "img/cloudy.jpg",
    Rain: "img/rainy.jpg",
    Snow: "img/snowy.jpg",
    Thunderstorm: "⛈️",
    Drizzle: "🌦️",
};

btn.addEventListener("click", async() => {
let location = input.value;
let URL = `${BASE_URL}${location}&appid=4b88e56d82b398bbd66fcf0c565eeeb9&units=metric`;
let data1 = await fetch(URL);
let data = await data1.json();

city.innerText = input.value.toUpperCase();
input.value = "";
if (data.cod !== 200) {
    alert("City not found");
    city.innerText = ""
    return;
}

let weather = data.weather;
weather = weather[0];
weatherShow.innerText = weather.main;

card.style.background = `url(${weatherMap[weather.main]})`

const main = data.main;
tempShow.innerText = `${main.temp}°C`;

humidityShow.innerText = `Humidity: ${main.humidity}%`;

let wind = data.wind;
windShow.innerText = `Wind: ${(wind.speed * 3.6).toFixed(1)} km/h`; 
});