const API_KEY = "YOUR_API_KEY_HERE";

function getWeather(city) {

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  axios.get(url)
    .then(function(response) {

      console.log(response.data);

      const data = response.data;

      displayWeather(data);

    })
    .catch(function(error) {

      console.log("Error fetching weather:", error);

    });
}

function displayWeather(data) {

  const city = data.name;
  const temp = data.main.temp;
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;

  document.getElementById("city").innerText = city;
  document.getElementById("temp").innerText = temp + " °C";
  document.getElementById("description").innerText = description;

  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

getWeather("London");