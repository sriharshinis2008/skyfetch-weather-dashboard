const API_KEY = "YOUR_API_KEY";

function WeatherApp(){

this.cityInput = document.getElementById("city-input");
this.searchBtn = document.getElementById("search-btn");
this.currentWeather = document.getElementById("current-weather");
this.forecastContainer = document.getElementById("forecast");
this.recentContainer = document.getElementById("recent-searches");

this.searchBtn.addEventListener("click", this.handleSearch.bind(this));

this.loadRecentSearches();
this.loadLastCity();
}

WeatherApp.prototype.handleSearch = function(){

const city = this.cityInput.value.trim();

if(city === ""){
alert("Enter city name");
return;
}

this.saveCity(city);
this.fetchWeather(city);
};

WeatherApp.prototype.fetchWeather = function(city){

const currentURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

Promise.all([
fetch(currentURL).then(res => res.json()),
fetch(forecastURL).then(res => res.json())
])

.then(([currentData, forecastData])=>{
this.displayCurrentWeather(currentData);
this.displayForecast(forecastData);
})

.catch(err=>{
console.log(err);
});
};

WeatherApp.prototype.displayCurrentWeather = function(data){

this.currentWeather.innerHTML = `
<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp} °C</p>
<p>${data.weather[0].description}</p>
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
`;
};

WeatherApp.prototype.displayForecast = function(data){

this.forecastContainer.innerHTML = "";

const daily = data.list.filter(item =>
item.dt_txt.includes("12:00:00")
);

daily.slice(0,5).forEach(day => {

const date = new Date(day.dt_txt);
const dayName = date.toLocaleDateString("en-US",{weekday:"short"});

const card = document.createElement("div");
card.classList.add("forecast-card");

card.innerHTML = `
<h3>${dayName}</h3>
<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
<p>${day.main.temp} °C</p>
<p>${day.weather[0].description}</p>
`;

this.forecastContainer.appendChild(card);
});
};

WeatherApp.prototype.saveCity = function(city){

localStorage.setItem("lastCity", city);

let cities = JSON.parse(localStorage.getItem("recentCities")) || [];

if(!cities.includes(city)){
cities.unshift(city);
}

cities = cities.slice(0,5);

localStorage.setItem("recentCities", JSON.stringify(cities));

this.loadRecentSearches();
};

WeatherApp.prototype.loadRecentSearches = function(){

const cities = JSON.parse(localStorage.getItem("recentCities")) || [];

this.recentContainer.innerHTML = "";

cities.forEach(city => {

const btn = document.createElement("button");
btn.textContent = city;

btn.addEventListener("click", ()=>{
this.fetchWeather(city);
});

this.recentContainer.appendChild(btn);
});
};

WeatherApp.prototype.loadLastCity = function(){

const lastCity = localStorage.getItem("lastCity");

if(lastCity){
this.fetchWeather(lastCity);
}
};

new WeatherApp();