// Purana Key: c32ad183cf87ab60e5a82d52222a6cb0
// Naya Key Test karein: 277de88065fd44ba557c3cf2492a6b89
const apiKey = "c32ad183cf87ab60e5a82d52222a6cb0";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherInfo = document.getElementById("weatherInfo");

  if (city === "") {
    weatherInfo.innerHTML = "<p>Please enter a city name 🌆</p>";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (data.cod === "404") {
      weatherInfo.innerHTML = "<p>City not found 😢</p>";
      return;
    }

    weatherInfo.innerHTML = `
      <h2>${data.name}</h2>
      <h3>${Math.round(data.main.temp)}°C</h3>
      <p>${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherInfo.innerHTML = "<p>Something went wrong ❌</p>";
  }
}
