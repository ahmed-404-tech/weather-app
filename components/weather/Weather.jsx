import React, { useEffect, useState } from "react";

const weatherIcons = {
  Clear: "sunny.png",
  Clouds: "cloudy.png",
  Rain: "rainy.png",
  Snow: "snowy.png",
  wind: "windy.png",
};


function Weather({ city, onWeatherChange }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_KEY}&units=metric`
      );
      const data = await res.json();
      setWeather(data);

      if (onWeatherChange) {
        onWeatherChange(data.weather[0].id);
      }
    };

    fetchWeather();
  }, [city]);

  if (!city) return <p>Select a city to see the weather</p>;

  return (
    <>
      {weather ? (
        <div className="h-1/2 flex items-center justify-center gap-14">
          <div className="w-64 h-64">
            <img
              src={`/icons/${weatherIcons[weather.weather[0].main] || "sunny.png"}`}
              alt="weather icon"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-8xl font-light text-white text-center">
              {weather.main.temp.toFixed(0)}°C
            </h1>
            <p className="text-xl font-light text-white text-center">
              {weather.weather[0].main}
            </p>
            <p className="text-2xl text-white text-center">
              {city.name}, <span className="font-bold">{city.country}</span>
            </p>

            <div className="flex gap-6 mt-2">
              <div className="flex flex-row gap-2">
                <img src="/icons/humidity.png" alt="" />
                <div className="flex flex-col">
                  <p className="text-white">{weather.main.humidity}%</p>
                  <p className="text-white">Humidity</p>
                </div>
              </div>
              <div className="flex flex-row gap-2">
                <img src="/icons/wind.png" alt="" />
                <div className="flex flex-col">
                  <p className="text-white">{weather.wind.speed} km/h</p>
                  <p className="text-white">Wind</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </>
  );
}

export default Weather;
