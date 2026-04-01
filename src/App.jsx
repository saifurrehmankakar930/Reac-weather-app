import React, { useState, useEffect } from "react";
import "./App.css";


const App = () => {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [weatherList, setWeatherList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const API_KEY = "489b9e13be654c8992b80415260301";

  useEffect(() => {
    if (!searchCity) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${searchCity}`
        );

        const data = await response.json();

        if (data.error) {
          setError(data.error.message);
        } else {
          setWeatherList((prev) => [data, ...prev]);
        }
      } catch (err) {
        setError("Network error");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [searchCity]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    setSearchCity(city);
    setCity("");
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
      
      {/* Heading */}
      <h1 className="text-3xl font-bold text-white text-center mb-6">
        Weather App
      </h1>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
        />

        <button
          type="submit"
          className="px-5 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:scale-105 transition"
        >
          Search
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <p className="text-center text-white mb-4">
          Loading...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-200 bg-red-500/20 rounded-lg p-3 mb-4">
          {error}
        </p>
      )}

      {/* Weather Cards */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto">
        {weatherList.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 rounded-xl p-4 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white">
              {item.location.name}
            </h2>

            <p className="text-white/80">
              {item.location.country}
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {item.current.temp_c}°C
            </p>

            <p className="text-white/80">
              {item.current.condition.text}
            </p>

            <div className="flex items-center justify-between mt-3">
              <p className="text-white/70 text-sm">
                Humidity: {item.current.humidity}%
              </p>

              <img
                src={`https:${item.current.condition.icon}`}
                alt="weather icon"
                className="w-12 h-12"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
};

export default App;