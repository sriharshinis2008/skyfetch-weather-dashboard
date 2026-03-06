const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function getWeather(city) {

  const loading = document.getElementById("loading");
  const error = document.getElementById("error");

  loading.style.display = "block";
  error.textContent = "";

  try {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);

    displayWeather(response.data);

  } catch (err) {

    error.textContent = "City not found. Please enter a valid city.";

  } finally {

    loading.style.display = "none";

  }
}

function displayWeather(data){

  document.getElementById("city").textContent = data.name;

  document.getElementById("temp").textContent =
    `Temperature: ${data.main.temp} °C`;

  document.getElementById("description").textContent =
    data.weather[0].description;

  const icon = data.weather[0].icon;

  document.getElementById("icon").src =
  `https://openweathermap.org/img/wn/${icon}@2x.png`;

}

searchBtn.addEventListener("click", () => {

  const city = cityInput.value.trim();

  if(city === ""){
    document.getElementById("error").textContent =
    "Please enter a city name";
    return;
  }

  getWeather(city);

});