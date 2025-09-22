"use client";
import React, { useState } from "react";

function SearchForm({ onSelect }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);

  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length >= 3) {
      const res = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_KEY}`
      );
      const data = await res.json();
      setResult(data);
    } else {
      setResult([]);
    }
  };

  const handleSelect = (city) => {
    setQuery(city.name);
    setResult([]);
    onSelect(city);
  };

  return (
    <div className="w-96 md:w-1/2 lg:w-1/3 relative">
      <input
        type="text"
        placeholder="Search"
        className="w-full bg-white outline-0 py-3 px-4 rounded-full text-lg"
        value={query}
        onChange={handleChange}
      />

      {result.length > 0 && (
        <ul className="bg-white py-3 px-4 rounded-4xl flex flex-col items-center gap-4 overflow-y-auto absolute top-14 w-full">
          {result.map((city, i) => (
            <li
              className="cursor-pointer"
              key={i}
              onClick={() => handleSelect(city)}
            >
              {city.name}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchForm;
