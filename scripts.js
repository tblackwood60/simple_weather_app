const input_city = document.querySelector('.enter_city');
const btn_search = document.querySelector('.get_weather');
const card = document.querySelector('.card');
const apiKey = "b156fddb64ea70b564f17b6fa001e3d8";

btn_search.addEventListener('click', async e => {
    e.preventDefault();
    const city = input_city.value;
    if (city !== '') {
        try {
            const weatherData = await GetWeatherData(city);
            DisplayWeatherInfo(weatherData);
        } catch(error) {
            console.error(error);
            DisplayError(error);
        }
    } else {
        DisplayError("Please enter a city")
    }
})


async function GetWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const res = await fetch(apiUrl);
    console.log(res);

    if(!res.ok) {
        throw new Error("Could not get a weather data");
    }
    return await res.json();
}


function DisplayWeatherInfo(data) {  
    console.log(data);

    const {name: city, main: {temp, humidity}, weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";
    card.style.backgroundColor = "rgb(142, 193, 238)";
    card.style.height = "270px";
    card.style.width = "auto";


    const cityDisplay = document.createElement('h1');
    const tempDisplay = document.createElement('p');
    const humidityDisplay = document.createElement('p');
    const descDisplay = document.createElement('p');
    const weatherEmoji = document.createElement('p');

    cityDisplay.textContent = city;
    tempDisplay.textContent = `Temperature: ${(temp - 273.15).toFixed(0)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = GetWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    weatherEmoji.classList.add("weather_emoji");
    descDisplay.classList.add("descDisplay");

    card.append(weatherEmoji, cityDisplay, tempDisplay, humidityDisplay, descDisplay);
}


function GetWeatherEmoji(weatherId) {
    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";

        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";
        
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";

        case (weatherId >= 600 && weatherId < 700):
            return "❄️";

        case (weatherId >= 700 && weatherId < 800):
            return "⋯";

        case (weatherId === 800):
            return "☀️";

        case (weatherId >= 801 && weatherId < 810):
            return "☁️";

        default: 
            return "❓";
    }
}


function DisplayError(msg) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = msg;
    errorDisplay.classList.add("errorDisplay");
    errorDisplay.style.display = "flex";

    card.textContent = '';
    card.style.display = "flex";
    card.style.height = "auto";
    card.style.width = "400px";
    card.style.backgroundColor = "#ffffff";
    card.appendChild(errorDisplay);
}

