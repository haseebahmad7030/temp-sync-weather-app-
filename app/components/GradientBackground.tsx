import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type WeatherCondition = | "Clear" | "Clouds" | "Rain" | "Snow"| "Thunderstorm"| string;

interface GradientBackgroundProps {
  weatherCondition?: WeatherCondition;
  children?: React.ReactNode;
}

const { width, height } = Dimensions.get("window");

const GradientBackground: React.FC<GradientBackgroundProps> = ({
  weatherCondition = "clear",
  children,
}) => {
  // Define gradient colors based on weather condition
  const getGradientColors = ():string[] => {
    switch (weatherCondition) {
      case "clear":
        return ["#1E90FF", "#87CEEB", "#E0F7FA"]; // Blue gradient for clear skies
      case "cloudy":
        return ["#607D8B", "#90A4AE", "#CFD8DC"]; // Gray gradient for cloudy
      case "rain":
        return ["#1A237E", "#303F9F", "#7986CB"]; // Dark blue gradient for rain
      case "snow":
        return ["#B3E5FC", "#E1F5FE", "#F5F5F5"]; // Light blue gradient for snow
      default:
        return ["#4CAF50", "#8BC34A", "#CDDC39"]; // Default gradient
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={getGradientColors()}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {children}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#87CEEB", // Fallback color if gradient doesn't load
  },
  gradient: {
    width,
    height,
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});

export default GradientBackground;
