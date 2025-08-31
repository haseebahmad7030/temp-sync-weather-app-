import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Droplets, Wind } from "lucide-react-native";

interface WeatherCardProps {
  city?: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  unit: "celsius" | "fahrenheit";
  onToggleUnit?: () => void;
}

const WeatherCard = ({
  city = "Unknown City",
  temperature = 25,
  condition = "Clear Sky",
  humidity = 65,
  windSpeed = 5.2,
  icon = "01d", // Default to clear sky day icon
  unit = "celsius",
  onToggleUnit = () => {},
}: WeatherCardProps) => {
  // Format temperature based on unit
  const formattedTemp = Math.round(temperature);
  const unitSymbol = unit === "celsius" ? "°C" : "°F";

  // Map OpenWeatherMap icon codes to image URLs
  const getWeatherIconUrl = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  return (
    <View className="w-[350px] h-[480px] bg-white/80 dark:bg-gray-800/80 rounded-3xl p-6 shadow-lg flex-col justify-between">
      {/* City Name */}
      <Text className="text-center text-xl font-semibold text-gray-700 dark:text-gray-200 mt-4 mb-2">
        {city}
      </Text>

      {/* Weather Icon */}
      <View className="items-center ">
        <Image
          source={{ uri: getWeatherIconUrl(icon) }}
          style={{ width: 120, height: 120 }}
          contentFit="contain"
          cachePolicy="memory" // helps avoid blank icons on Expo
        />
      </View>

      {/* Temperature and Condition */}
      <View className="items-center mb-6">
        <View className="flex-row items-center">
          <Text className="text-7xl font-bold text-gray-800 dark:text-white">
            {formattedTemp}
          </Text>
          <TouchableOpacity onPress={onToggleUnit} className="ml-2">
            <Text className="text-2xl font-semibold text-gray-600 dark:text-gray-300">
              {unitSymbol}
            </Text>
          </TouchableOpacity>
        </View>
        <Text className="text-xl text-gray-600 dark:text-gray-300 mt-2">
          {condition}
        </Text>
      </View>

      {/* Weather Details */}
      <View className="flex-row justify-between mb-2">
        {/* Humidity */}
        <View className="flex-1 flex-row items-center justify-center p-3 bg-blue-100/50 dark:bg-blue-900/30 rounded-xl">
          <Droplets size={24} color="#3b82f6" />
          <View className="ml-2">
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              Humidity
            </Text>
            <Text className="text-lg font-semibold text-gray-800 dark:text-white">
              {humidity}%
            </Text>
          </View>
        </View>

        {/* Wind Speed */}
        <View className="flex-1 flex-row items-center justify-center p-3 bg-blue-100/50 dark:bg-blue-900/30 rounded-xl ml-4">
          <Wind size={24} color="#3b82f6" />
          <View className="ml-2">
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              Wind
            </Text>
            <Text className="text-lg font-semibold text-gray-800 dark:text-white">
              {windSpeed} m/s
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default WeatherCard;
