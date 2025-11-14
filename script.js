const slider = document.querySelector('.header-slider');

setInterval(() => {
    const active = slider.querySelector('img.active')
    active.classList.remove('active');
    const next = active.nextElementSibling || slider.firstElementChild;
    next.classList.add('active');
}, 3500)

const searchForm = document.querySelector('.search-box');
const city = document.getElementById('city');

const apiKey = "4214aee7c6645b4d73d2beaeb42e20b0";

searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cityName = city.value; 
    if (!cityName) return;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=imperial&appid=${apiKey}`;

    try {
        const weather_data = await fetch (apiUrl).then(response => response.json());

        document.querySelector(".city-name").textContent = `${weather_data.name}, ${weather_data.sys.country}`;
        document.querySelector(".temperature").textContent = `Temperature:${weather_data.main.temp}°F`;
        document.querySelector(".feels-like-temp").textContent = `Feels like: ${weather_data.main.feels_like}°F`;
        document.querySelector(".description").textContent = `Description: ${weather_data.weather[0].description}`;
        document.querySelector(".humidity").textContent = `Humidity: ${weather_data.main.humidity}%`;
        document.querySelector(".wind").textContent = `Wind Speed: ${weather_data.wind.speed} mph`;
        
    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("City not found. Please try again.");
    }
});