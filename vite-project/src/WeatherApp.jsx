import React, { useState } from "react";
import {
  WiDaySunny,
  WiCloud,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeatherIcon = (code) => {
    if (code === 0) return <WiDaySunny size={80} />;
    if ([1, 2, 3].includes(code)) return <WiCloud size={80} />;
    if ([45, 48].includes(code)) return <WiFog size={80} />;
    if (
      [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)
    )
      return <WiRain size={80} />;
    if ([71, 73, 75, 77, 85, 86].includes(code))
      return <WiSnow size={80} />;
    if ([95, 96, 99].includes(code))
      return <WiThunderstorm size={80} />;

    return <WiCloud size={80} />;
  };

  const searchWeather = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);

      // Step 1: Get coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } =
        geoData.results[0];

      // Step 2: Get weather
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const weatherData = await weatherResponse.json();

      setWeather({
        city: name,
        country,
        ...weatherData.current_weather,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        textAlign: "center",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
      }}
    >
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "70%",
          marginRight: "10px",
        }}
      />

      <button onClick={searchWeather}>
        Search
      </button>

      {loading && <p>Loading...</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          {getWeatherIcon(weather.weathercode)}

          <h3>
            {weather.city}, {weather.country}
          </h3>

          <h1>{weather.temperature}°C</h1>

          <p>
            Wind Speed: {weather.windspeed} km/h
          </p>

          <p>
            Wind Direction: {weather.winddirection}°
          </p>

          <p>
            Time: {new Date(weather.time).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;