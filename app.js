const API_KEY = "YOUR_API_KEY";

function WeatherApp(){

    this.cityInput = document.getElementById("city-input");
    this.searchBtn = document.getElementById("search-btn");
    this.currentWeather = document.getElementById("current-weather");
    this.forecastContainer = document.getElementById("forecast");

    this.searchBtn.addEventListener("click", this.handleSearch.bind(this));
}

WeatherApp.prototype.handleSearch = function(){

    const city = this.cityInput.value.trim();

    if(city === ""){
        alert("Please enter a city");
        return;
    }

    this.fetchWeather(city);
};

WeatherApp.prototype.fetchWeather = function(city){

    const currentWeatherURL =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    Promise.all([
        fetch(currentWeatherURL).then(res => res.json()),
        fetch(forecastURL).then(res => res.json())
    ])

    .then(([currentData, forecastData]) => {

        this.displayCurrentWeather(currentData);
        this.displayForecast(forecastData);

    })

    .catch(error => {
        console.log("Error:", error);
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

    const dailyForecast = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    dailyForecast.slice(0,5).forEach(day => {

        const date = new Date(day.dt_txt);

        const dayName = date.toLocaleDateString("en-US",{
            weekday:"short"
        });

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

new WeatherApp();