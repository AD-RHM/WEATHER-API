const api_key = "1245b5ba964a4c96f3ea7ccad2989c37";
const input = document.getElementById("search-bar");
const weatherDataContainer = document.querySelector(".weather-data-container");
const cityResult = document.getElementById("city");
const tempResult = document.getElementById("temp");
const humidityResult = document.getElementById("Humidity");
const descResult = document.getElementById("desc");
const itemResult = document.getElementById("item"); 


async function getData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const response = await fetch(apiURL)
    if(!response.ok){
        console.error("Couldn't fetch data");
    }
    return await response.json();
}

async function getInput(){
    const cityValue = input.value;
    if (cityValue) {
        try {
                const retrieveData = await getData(cityValue);
                displayData(retrieveData);
    } catch (error) {
        return new Error(error);
    }
    }else{
        errorHandaling(error);
    }
}

function displayData(retrieveData){

    const {
        name : city,
        main : {temp,humidity},
        weather : [{id,description}]
    } = retrieveData;
    
    cityResult.textContent = city;
    tempResult.textContent = (temp - 273.15).toFixed(1) + "C";
    descResult.textContent = description;
    humidityResult.textContent = "Humidity: " + humidity + "%";
    itemResult.textContent = getWeatherEmojy(id);
}


function errorHandaling(error){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = error;
    errorDisplay.classList.add("errorDisplay");
    weatherDataContainer.appendChild(errorDisplay);
};

function getWeatherEmojy(id) {
    switch (true) {
        case (id >= 200 && id <= 232 ):
            return "🌩️";
        case (id >= 300 && id <= 321 ):
            itemResult.textContent = "🌧️";

        case (id >= 500 && id <= 531 ):
           return "🌦️​";

        case (id >= 600 && id <= 622 ):
            return "❄️​";

        case (id >= 701 && id <= 781 ):
            return "🌫️​";
        case (id === 800 ):
            return "☀️";
        case (id === 801 ):
            return "​🌤️​";
        case (id >= 802 && id <= 803 ):
            return "☁️";
        default:
            return "❓​";

    }
}

