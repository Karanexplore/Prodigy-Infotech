const apiKey = "7e41277fd5d57a499f201d23461f6b15"; 

// Function to fetch weather by city name
function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      showWeather(data);
    })
    .catch(error => {
      document.getElementById("weatherResult").innerHTML = "<p>Error fetching data</p>";
    });
}

// Function to display weather data
function showWeather(data) {
  if (data.cod === "404") {
    document.getElementById("weatherResult").innerHTML = `<p>City not found</p>`;
    return;
  }

  const weatherHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;

  document.getElementById("weatherResult").innerHTML = weatherHTML;
}
