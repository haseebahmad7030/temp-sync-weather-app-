// components/WeeklyForecast.tsx
import React from "react";
import { View, Text, Image, FlatList } from "react-native";

type Props = {
  forecast: any[]; // from API (daily forecast array)
};

const WeeklyForecast = ({ forecast }: Props) => {
  // helper to get day name
  const getDayName = (dt: number) => {
    const date = new Date(dt * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short" }); // e.g. Mon
  };

  return (
    <View className="mt-6">
      <Text className="text-white text-lg font-semibold mb-3">
        5-Day Forecast
      </Text>

      <FlatList
        data={forecast}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View className="bg-white/20 rounded-2xl p-4 mr-3 items-center w-24">
            {/* Day name */}
            <Text className="text-white font-medium mb-2">
              {getDayName(item.dt)}
            </Text>

            {/* Weather icon */}
            <Image
              source={{
                uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
              }}
              style={{ width: 40, height: 40 }}
            />

            {/* Min / Max Temp */}
            <Text className="text-white mt-2">
              {Math.round(item.temp.max)}° / {Math.round(item.temp.min)}°
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default WeeklyForecast;
