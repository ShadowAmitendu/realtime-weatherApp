import React, { useState, useEffect } from 'react';

const Forecast = () => {
  const [forecastData, setForecastData] = useState([]);

  useEffect(() => {
    const fetchForecast = async () => {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const baseUrl = import.meta.env.VITE_WEATHER_BASE_URL;
      const city = "Kolkata";

      const url = `${baseUrl}/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;
      
      try {
        const response = await fetch(url);
        const data = await response.json();
        // We only need the array of days from the massive JSON
        setForecastData(data.forecast.forecastday);
      } catch (error) {
        console.error("Error fetching forecast:", error);
      }
    };

    fetchForecast();
  }, []);

  // Show nothing or a simple loader while waiting
  if (forecastData.length === 0) {
    return <div className="text-white text-2xl animate-pulse">Loading Forecast...</div>;
  }

  return (
    <div className="w-full h-full flex flex-col justify-between py-4">
      
      {forecastData.map((dayItem, index) => {

        const dateObj = new Date(dayItem.date);
        const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

        return (
          // ROW CONTAINER
          <div key={index} className="flex items-center justify-between">
            
            {/* Left: Day Name */}
            <span className="text-white text-4xl font-medium w-24">
              {dayName}
            </span>

            {/* Right: Icon Group + Temp */}
            <div className="flex items-center gap-6">
              
              {/* Icon */}
              <img 
                src={`https:${dayItem.day.condition.icon}`} 
                alt="weather icon" 
                className="w-12 h-12"
              />
              
              {/* Temp */}
              {/* w-32 ensures all temps align perfectly even if digits change */}
              <span className="text-white text-4xl font-medium w-32 text-right">
                {Math.round(dayItem.day.avgtemp_c)}° C
              </span>
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default Forecast;