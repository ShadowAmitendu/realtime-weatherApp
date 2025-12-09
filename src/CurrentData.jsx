import React, { useState, useEffect } from 'react';

const CurrentData = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const baseUrl = import.meta.env.VITE_WEATHER_BASE_URL;
      const city = "Kolkata";

      const url = `${baseUrl}/current.json?key=${apiKey}&q=${city}&aqi=no`;

      try {
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching current weather:", error);
      }
    };
    fetchWeather();
  }, []);

  if (!data) {
    return (
      <div className="w-full h-full bg-[#FCD34D] rounded-[3rem] p-10 flex items-center justify-center">
        <span className="text-black font-medium text-2xl animate-pulse">Loading Weather...</span>
      </div>
    );
  }

  const { current, location } = data;
  const dateObj = new Date(location.localtime);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <div className="w-full h-full bg-[#FCD34D] rounded-[3rem] p-10 flex flex-col relative">
      
      {/* Day Name */}
      <div className="absolute top-10 right-10 text-2xl font-medium text-black">
        {dayName}
      </div>

      {/* Icon & Condition */}
      <div className="mt-8">
        <div className="flex items-center gap-6">
            <img 
                src={`https:${current.condition.icon}`} 
                alt="weather icon" 
                className="w-24 h-24" // Made icon larger
            />
            <span className="text-4xl text-black font-medium">
                {current.condition.text}
            </span>
        </div>
      </div>

      {/* Temperature */}
      <div className="grow flex items-center">
        {/* Increased font size for full-screen view */}
        <h1 className="text-[12rem] leading-none font-medium text-black">
            {Math.round(current.temp_c)}
            <span className="text-6xl relative -top-20">° C</span>
        </h1>
      </div>

      {/* City */}
      <div className="text-5xl font-medium text-black">
        {location.name}
      </div>

    </div>
  );
};

export default CurrentData;