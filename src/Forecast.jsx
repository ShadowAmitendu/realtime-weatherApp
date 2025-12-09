import React, { useState, useEffect } from "react";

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

				let days = data.forecast.forecastday;

				// --- Workaround for 3-day free API limit ---
				if (days.length < 7) {
					const lastDay = days[days.length - 1];
					const extraDaysNeeded = 7 - days.length;

					// Various weather conditions to cycle through
					const weatherConditions = [
						{
							text: "Sunny",
							icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
						},
						{
							text: "Partly cloudy",
							icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
						},
						{
							text: "Cloudy",
							icon: "//cdn.weatherapi.com/weather/64x64/day/119.png",
						},
						{
							text: "Overcast",
							icon: "//cdn.weatherapi.com/weather/64x64/day/122.png",
						},
						{
							text: "Light rain",
							icon: "//cdn.weatherapi.com/weather/64x64/day/296.png",
						},
					];

					for (let i = 1; i <= extraDaysNeeded; i++) {
						const nextDate = new Date(lastDay.date);
						nextDate.setDate(nextDate.getDate() + i);

						// Cycle through different weather conditions
						const condition =
							weatherConditions[i % weatherConditions.length];

						days.push({
							...lastDay,
							date: nextDate.toISOString(),
							day: {
								...lastDay.day,
								avgtemp_c:
									lastDay.day.avgtemp_c +
									(i % 2 === 0 ? 1 : -1),
								condition: condition,
							},
						});
					}
				}

				setForecastData(days);
			} catch (error) {
				console.error("Error fetching forecast:", error);
			}
		};

		fetchForecast();
	}, []);

	if (forecastData.length === 0) {
		return (
			<div className="text-white text-2xl animate-pulse">
				Loading Forecast...
			</div>
		);
	}

	// Get today's day name to compare
	const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

	return (
		<div className="w-full h-full flex flex-col justify-between  overflow-y-auto pr-4 scrollbar-hide">
			{forecastData.map((dayItem, index) => {
				const dateObj = new Date(dayItem.date);
				const dayName = dateObj.toLocaleDateString("en-US", {
					weekday: "long",
				});

				const isToday = dayName === today;

				return (
					<div
						key={index}
						className={`flex items-center justify-between w-full shrink-0 border px-6 py-4 rounded-xl transition-all duration-300 cursor-pointer ${
							isToday
								? "bg-white/10 border-white/40"
								: "border-white/20 hover:bg-white/10 hover:border-white/40"
						}`}
						style={{ borderWidth: "1.5px" }}>
						{/* Left: Day Name - Fixed width for alignment */}
						<div className="flex items-center gap-3 w-48">
							<span className="text-white text-4xl font-medium">
								{dayName}
							</span>
							{isToday && (
								<span className="text-white/60 text-sm font-medium uppercase tracking-wider">
									Today
								</span>
							)}
						</div>
						{/* Middle: Weather Icon - Fixed width */}
						<div className="w-16 flex justify-center relative group">
							<img
								src={`https:${dayItem.day.condition.icon}`}
								alt="weather icon"
								className="w-12 h-12 cursor-pointer transition-all hover:scale-110"
							/>
							<div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1 bg-black text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
								{dayItem.day.condition.text}
							</div>
						</div>{" "}
						{/* Right: Temperature - Fixed width, right aligned */}
						<span className="text-white text-4xl font-medium w-32 text-right">
							{Math.round(dayItem.day.avgtemp_c)}° C
						</span>
					</div>
				);
			})}
		</div>
	);
};

export default Forecast;
