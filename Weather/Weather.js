const apiKey = "132042f2dba620f489e383d1c1157a67";
const Url = `https://api.openweathermap.org/data/2.5/weather?&units=metric&q=`;

const Temperature = document.querySelector(".weatherin");
const Citys = document.querySelector(".city");
const InputText = document.querySelector(".inputText");
const Btn = document.querySelector(".btn");
const WeatherIcon = document.querySelector("#rain-icon");
const LEFT = document.querySelector(".left");
const RIGHT = document.querySelector('.right')
const PER = document.querySelector(".per");
const SPEED = document.querySelector(".speen-h");


function GetWeather(city) {
  return fetch(Url + city + `&appid=${apiKey}`); 
}

Btn.addEventListener("click", () => {
  const city = InputText.value.trim(); 
 
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  GetWeather(city)
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`City not found (${response.status})`);
      }
      return response.json();
    })
    .then(function (data) {
      const temperature = data.main.temp;
      const windSpeed = data.wind.speed;
      const humidity = data.main.humidity;
      const weatherDescription = data.weather[0].main.toLowerCase();
      
     if (weatherDescription.includes("cloud")) {
       WeatherIcon.src = "cloudy.png"; 
     } else if (weatherDescription.includes("rain")) {
       WeatherIcon.src = "raining.png"; 
     } else if (weatherDescription.includes("clear")) {
       WeatherIcon.src = "sun.png"; // Sun image path
     }else if (weatherDescription.includes("Smoke")) {
       WeatherIcon.src = "storm.png";
     } else {
       WeatherIcon.src = "sun.png"; 
     }
    
       WeatherIcon.style.display = "flex";
       LEFT.style.display = "flex";
       RIGHT.style.display = "flex";
 
      
      Temperature.innerHTML = `${Math.round(temperature)}&degC`;
      Citys.innerHTML = data.name;
      SPEED.innerHTML = `${windSpeed}km/h`;
      PER.innerHTML =  `${humidity}%`

     
     
    })
    .catch((err) => alert(err.message));
});
