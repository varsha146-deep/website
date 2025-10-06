
const API_KEY = `0c4a7be194a762cefb58179c0491f45f`;

const searchTemperature = () => {
   const city = document.getElementById("city-name").value;
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric;`

   fetch(url)
   .then(res => res.json())
   .then(data => displayTemperature(data))
   .catch(err => alert("City not found!"));
};

const setinnerText = (id, text) => {
   document.getElementById(id).innerText = text;
};

const displayTemperature = temperature => {
   setinnerText('city', temperature.name);
   setinnerText('weather', temperature.weather[0].main);
   setinnerText('temp', temperature.main.temp);
   //////neww////////////////////
    setinnerText('humidity',temperature.main.humidity);
 const windspeed =(temperature.wind.speed*3.6).toFixed(1)
 setinnerText('wind',windspeed)
   
};