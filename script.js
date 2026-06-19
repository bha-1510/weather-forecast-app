const apiKey = "6f352747e7a7ed92a7a535b6ca963677";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    const city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city){

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod === "404"){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText =
        data.name;

        document.getElementById("temperature").innerText =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerText =
        data.weather[0].description;

        document.getElementById("humidity").innerText =
        `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
        `${data.wind.speed} km/h`;

        const iconCode = data.weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    }
    catch(error){
        alert("Something went wrong");
    }
}
document.getElementById("cityInput").addEventListener("keypress",function(e){
    if(e.key==="Enter"){
        searchBtn.click();
    }
});
document.getElementById("locationBtn")
.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition(
        async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

            const response = await fetch(url);
            const data = await response.json();

            document.getElementById("cityName").innerText =
            data.name;

            document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)}°C`;

            document.getElementById("description").innerText =
            data.weather[0].description;

            document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

            document.getElementById("wind").innerText =
            `${data.wind.speed} km/h`;

            const iconCode = data.weather[0].icon;

            document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        }
    );

});

function updateDateTime(){
    const now=new Date();
document.getElementById("dateTime").innerText=now.toLocaleString();    
}
updateDateTime();
setInterval(updateDateTime, 1000);