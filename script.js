const last_updated_epoch = document.querySelector('#last_updated_epoch');
const last_updated = document.querySelector('#last_updated');
const temp_c = document.querySelector('#temp_c');
const temp_f = document.querySelector('#temp_f');


async function getWeather(city) {
    const url = `http://api.weatherapi.com/v1/current.json?key=39fe0158a76c491ea70142543253105&q=${city}&aqi=no`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        humidity.innerHTML = data.current.humidity;
        precipitation.innerHTML = data.current.precip_in;
        temp_c.innerHTML = data.current.temp_c;
        temp_f.innerHTML = data.current.temp_f;
        min_temp.innerHTML = data.current.temp_f;
        max_temp.innerHTML = data.current.temp_f;
        feels_like.innerHTML = data.current.feelslike_c;
        cityname.innerHTML = data.location.name;
    }
    catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

submit.addEventListener('click', (e) => {
    e.preventDefault();
    getWeather(city.value);
});

getWeather('Delhi'); // Default city on page load
