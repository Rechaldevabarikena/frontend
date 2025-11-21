document.getElementById('searchButton').addEventListener('click', function() {
    const city = document.getElementById('citySelect').value;
    if (!city) {
        alert('Please select a city');
        return;
    }
    // Example with OpenWeatherMap
    const apiKey = 'd0662a8b7c98e67f72534e20f8dec67c'; // Replace with your actual API key
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('location').textContent = data.name;
            document.getElementById('temperature').textContent = `Temperature: ${data.main.temp}°C`;
            document.getElementById('description').textContent = `Weather: ${data.weather[0].description}`;
            document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
            document.getElementById('wind').textContent = `Wind Speed: ${data.wind.speed} m/s`;
        })
        .catch(error => {
            document.getElementById('location').textContent = '';
            document.getElementById('temperature').textContent = '';
            document.getElementById('description').textContent = '';
            document.getElementById('humidity').textContent = '';
            document.getElementById('wind').textContent = '';
            alert('Could not fetch weather data. Please try again.');
        });
});
