import { useState } from 'react'
import './App.css'

const API_KEY = '7dad12a89d44053ab6ed299b5aabc661'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    if (!city.trim()) return
    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      )

      if (!res.ok) {
        if (res.status === 404) throw new Error('City not found')
        throw new Error('Something went wrong')
      }

      const data = await res.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  const formatTime = (unix, tz) => {
    const date = new Date((unix + tz) * 1000)
    return date.toUTCString().match(/\d{2}:\d{2}/)[0]
  }

  const windDirection = (deg) => {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    return dirs[Math.round(deg / 45) % 8]
  }

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center p-4">
      <div className="bg-white text-black w-full max-w-md p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          Weather App
        </h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="city" className="text-2xl font-serif flex justify-center ">
            City
          </label>

          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter city name..."
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <button
          onClick={handleSearch}
          disabled={loading}
          className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>

        {error && (
          <p className="mt-4 text-red-600 text-center font-medium">{error}</p>
        )}

        {weather && (
          <div className="mt-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold">{weather.name}, {weather.sys.country}</h2>
              <p className="text-xs text-gray-400">
                {weather.coord.lat.toFixed(2)}°, {weather.coord.lon.toFixed(2)}°
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                className="mx-auto"
              />
              <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
              <p className="capitalize text-gray-600">{weather.weather[0].description}</p>
              <p className="text-sm text-gray-400">
                Feels like {Math.round(weather.main.feels_like)}°C · H:{Math.round(weather.main.temp_max)}° L:{Math.round(weather.main.temp_min)}°
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-gray-500">Humidity</p>
                <p className="font-semibold text-lg">{weather.main.humidity}%</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-gray-500">Pressure</p>
                <p className="font-semibold text-lg">{weather.main.pressure} hPa</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-gray-500">Wind</p>
                <p className="font-semibold text-lg">
                  {weather.wind.speed} m/s {windDirection(weather.wind.deg)}
                </p>
                <p className="text-xs text-gray-400">{weather.wind.deg}° {weather.wind.gust ? `· gust ${weather.wind.gust} m/s` : ''}</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-gray-500">Clouds</p>
                <p className="font-semibold text-lg">{weather.clouds.all}%</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-3">
                <p className="text-gray-500">Sunrise</p>
                <p className="font-semibold text-lg">{formatTime(weather.sys.sunrise, weather.timezone)}</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-3">
                <p className="text-gray-500">Sunset</p>
                <p className="font-semibold text-lg">{formatTime(weather.sys.sunset, weather.timezone)}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;