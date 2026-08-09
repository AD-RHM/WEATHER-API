const api_key = "1245b5ba964a4c96f3ea7ccad2989c37";
const input = document.getElementById("search-bar");
const weatherDataContainer = document.querySelector(".weather-data-container");
const cityResult = document.getElementById("city");
const tempResult = document.getElementById("temp");
const humidityResult = document.getElementById("Humidity");
const descResult = document.getElementById("desc");

async function getData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const response = await fetch(apiURL)
    if(!response.ok){
        console.error("Couldn't fetch data");
    }
    return await response.json();
}

function getInput(){
    const cityValue = input.value;
    if (cityValue) {
        try {
                const retrieveData = getData(cityValue);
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
};

function getCityData(){};
function getTempData(){};
function getDescriptionData(){};
function getItemData(){};

function errorHandaling(error){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = error;
    errorDisplay.classList.add("errorDisplay");
    weatherDataContainer.appendChild(errorDisplay);
};

