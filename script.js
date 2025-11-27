const wether_app = document.querySelector(".wether_app");
const cityInput = document.querySelector(".cityName");
const card = document.querySelector(".card")
const APIkey = "d179475841fd38d430530e8fe1918f6d";

wether_app.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityInput.value;
    if (city) {
        try {
            const weatherData = await getWeatherDetails(city);
            displayWeatherdata(weatherData);
        }

        catch (error) {
            console.error(error);
            displayError(error);
        }

    }

    else {
        displayError("Please enter a city");
    }

})

async function getWeatherDetails(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`;

    const response = await fetch(apiURL);

    if (!response.ok) {
        throw new Error("Could'nt fetch weather data");
    }
    return await response.json();
}

function displayWeatherdata(data) {
    const { name: city, main: { temp, humidity }, weather: [{ description, id }] } = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const HumidityDisplay = document.createElement("p");
    const Descsisplay = document.createElement("p");
    const EmojiDisplay = document.createElement("p");


    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    HumidityDisplay.textContent = `Humidity:${humidity}%`
    Descsisplay.textContent = description;
    EmojiDisplay.textContent = displayEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    HumidityDisplay.classList.add("HumidityDisplay");
    Descsisplay.classList.add("Descsisplay");
    EmojiDisplay.classList.add("EmojiDisplay");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(HumidityDisplay);
    card.appendChild(Descsisplay);
    card.appendChild(EmojiDisplay);
}

function displayEmoji(weatherId) {

    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";


        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";

        case (weatherId >= 400 && weatherId < 600):
            return "🌧️";

        case (weatherId >= 600 && weatherId < 700):
            return "❄️";

        case (weatherId >= 700 && weatherId < 800):
            return "🌤️";

        case (weatherId === 800):
            return "☀️";

        case (weatherId >= 800 && weatherId < 810):
            return "☁️";

        default:
            return "❓";

    }

}

function displayError(messege) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = messege;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}