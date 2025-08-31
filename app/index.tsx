import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as Location from "expo-location";
import { RefreshCw } from "lucide-react-native";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import GradientBackground from "./components/GradientBackground";
import WeeklyForecast from "./components/WeeklyForecast";

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

// Default mock weather
const defaultWeatherData = {
  city: "New York",
  temperature: 23,
  condition: "Clear",
  humidity: 45,
  windSpeed: 8,
  icon: "01d",
};

export default function HomeScreen() {
  const [weatherData, setWeatherData] = useState(defaultWeatherData);
  const [weeklyForecast, setWeeklyForecast] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [useCelsius, setUseCelsius] = useState(true);

  // ✅ Fetch weekly forecast
  // Fetch 5-day forecast (works with free API)
  const fetchWeeklyForecast = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      // console.log("Forecast API data:", data); // 👈 debug

      if (response.ok && data.list) {
        // Group forecasts by day
        const dailyMap: Record<string, any[]> = {};

        data.list.forEach((item: any) => {
          const date = new Date(item.dt * 1000);
          const day = date.toLocaleDateString("en-US", { weekday: "short" });

          if (!dailyMap[day]) dailyMap[day] = [];
          dailyMap[day].push(item);
        });

        // Pick 1 forecast per day (midday or first available)
        const dailyForecast = Object.keys(dailyMap).map((day) => {
          const forecasts = dailyMap[day];
          const midday = forecasts[Math.floor(forecasts.length / 2)];

          return {
            dt: midday.dt,
            temp: {
              min: Math.min(...forecasts.map((f) => f.main.temp_min)),
              max: Math.max(...forecasts.map((f) => f.main.temp_max)),
            },
            weather: midday.weather,
          };
        });

        setWeeklyForecast(dailyForecast.slice(0, 5)); // Only 5 days
      } else {
        console.log("Error fetching weekly forecast:", data);
      }
    } catch (err) {
      console.log("Failed to fetch weekly forecast", err);
    }
  };

  // ✅ Fetch weather by location
  const getLocationWeather = async () => {
    setLoading(true);
    setError("");

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setError("Permission to access location was denied");
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (response.ok) {
        setWeatherData({
          city: data.name,
          temperature: data.main.temp,
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          icon: data.weather[0].icon,
        });

        fetchWeeklyForecast(latitude, longitude);
      } else {
        setError(data.message || "Could not fetch weather");
      }
    } catch (err) {
      setError("Failed to fetch location weather");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch weather by city search
  const handleCitySearch = async (city: string) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (response.ok) {
        setWeatherData({
          city: data.name,
          temperature: data.main.temp,
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          icon: data.weather[0].icon,
        });

        fetchWeeklyForecast(data.coord.lat, data.coord.lon);
      } else {
        setError(data.message || "City not found");
      }
    } catch (err) {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Toggle Celsius/Fahrenheit
  const toggleTemperatureUnit = () => {
    setUseCelsius(!useCelsius);
  };

  const refreshWeather = () => {
    handleCitySearch(weatherData.city);
  };

  useEffect(() => {
    getLocationWeather();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <GradientBackground weatherCondition={weatherData.condition}>
          <StatusBar style="light" />
          <SafeAreaView className="flex-1 w-full">
            <View className="flex-1 px-5 pt-12 pb-8">
              {/* Header */}
              <View className="flex-row justify-between items-center mb-6">
                <Text className="text-white text-2xl font-bold">
                  Temp-Sync |Weather App|
                </Text>
                <TouchableOpacity
                  onPress={refreshWeather}
                  className="p-2 rounded-full bg-white/20"
                >
                  <RefreshCw size={20} color="white" />
                </TouchableOpacity>
              </View>

              {/* Search bar */}
              <SearchBar onSearch={handleCitySearch} />

              {error ? (
                <View className="my-4 p-4 bg-red-500/70 rounded-lg">
                  <Text className="text-white text-center">{error}</Text>
                </View>
              ) : null}

              {/* Weather & Forecast */}
              {loading ? (
                <View className="flex-1 justify-center items-center">
                  <ActivityIndicator size="large" color="white" />
                  <Text className="text-white mt-4">
                    Loading weather data...
                  </Text>
                </View>
              ) : (
                <>
                  {/* Center Weather Card */}
                  <View className="flex-1 justify-center items-center">
                    <WeatherCard
                      city={weatherData.city}
                      temperature={weatherData.temperature}
                      condition={weatherData.condition}
                      humidity={weatherData.humidity}
                      windSpeed={weatherData.windSpeed}
                      icon={weatherData.icon}
                      unit={useCelsius ? "celsius" : "fahrenheit"}
                      onToggleUnit={toggleTemperatureUnit}
                    />
                  </View>

                  {/* Weekly Forecast below */}

                  {weeklyForecast.length > 0 && (
                    <View className="pb-8">
                      <WeeklyForecast forecast={weeklyForecast} />
                    </View>
                  )}
                </>
              )}
            </View>
          </SafeAreaView>
        </GradientBackground>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
