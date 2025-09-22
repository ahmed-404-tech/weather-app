"use client";
import { useState, useEffect } from "react";
import SearchForm from "@/components/Forms/SearchForm";
import Weather from "@/components/weather/Weather";
import getBackgroundByWeather from "@/utils/getBackgroundByWeather";

export default function Home() {
  const [city, setCity] = useState(null);
  const [weatherId, setWeatherId] = useState(null);
  const [background, setBackground] = useState("linear-gradient(to bottom, #4facfe, #00f2fe)");


  useEffect(() => {
    if (!weatherId) return;

    const newBg = getBackgroundByWeather(weatherId);
    const timeout = setTimeout(() => setBackground(newBg), 100);
    return () => clearTimeout(timeout);
  }, [weatherId]);

  return (
    <div
      className="w-full h-screen flex justify-center items-center flex-col gap-6 transition-all duration-1000"
      style={{ background }}
    >
      <SearchForm onSelect={(city) => setCity(city)} />
      <Weather city={city} onWeatherChange={(id) => setWeatherId(id)} />
    </div>
  );
}
