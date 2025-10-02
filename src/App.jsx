import { useState, useEffect } from "react";
import "./index.css";

export default function WeatherApp() {
  const [location, setLocation] = useState("Detecting location...");
  const [icon, setIcon] = useState("");
  const [temperature, setTemperature] = useState("");
  const [description, setDescription] = useState("");
  const [celsiusTemp, setCelsiusTemp] = useState(null);
  const [isCelsius, setIsCelsius] = useState(true);

  // Get user's location
  useEffect(() => {
    function getWeather(lat, lon) {
      const api = `https://weather-proxy.freecodecamp.rocks/api/current?lat=${lat}&lon=${lon}`;

      fetch(api)
        .then((res) => res.json())
        .then((data) => {
          setLocation(`${data.name}, ${data.sys.country}`);
          setDescription(data.weather[0].description);
          setIcon(data.weather[0].icon);
          setCelsiusTemp(data.main.temp);
          setTemperature(`${data.main.temp.toFixed(1)} °C`);
          setBackground(data.weather[0].main);
        })
        .catch(() => setLocation("Weather data unavailable."));
    }

    function success(position) {
      const { latitude, longitude } = position.coords;
      getWeather(latitude, longitude);
    }

    function error() {
      setLocation("Unable to retrieve your location.");
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(success, error);
    } else {
      setLocation("Geolocation is not supported by this browser.");
    }
  }, []);

 

  // Toggle °C and °F
  function toggleUnit() {
    if (celsiusTemp === null) return;
    if (isCelsius) {
      const fahrenheit = (celsiusTemp * 9) / 5 + 32;
      setTemperature(`${fahrenheit.toFixed(1)} °F`);
    } else {
      setTemperature(`${celsiusTemp.toFixed(1)} °C`);
    }
    setIsCelsius(!isCelsius);
  }

  // Change background based on weather
  function setBackground(weatherMain) {
    const backgrounds = {
      Clear: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
      Clouds: "url('https://images.unsplash.com/photo-1503264116251-35a269479413')",
      Rain: "url('https://images.unsplash.com/photo-1505672678657-cc7037095e2c')",
      Snow: "url('https://images.unsplash.com/photo-1608889175150-48bbd82a10a3')",
      Thunderstorm: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
      Drizzle: "url('https://images.unsplash.com/photo-1527766833261-b09c3163a791')",
      Mist: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')",
    };
    document.body.style.backgroundImage =
      backgrounds[weatherMain] || backgrounds["Clear"];
  }

  return (
    <div className="local-weather">
      <h1>Local Weather</h1>
      <div id="weather">
        <p id="location">{location}</p>
        {icon && <img id="icon" src={icon} alt="Weather Icon" />}
        <p id="temperature">{temperature}</p>
        <p id="description">{description}</p>
        <button onClick={toggleUnit}>Toggle °F/°C</button>
      </div>
    </div>
  );
}
