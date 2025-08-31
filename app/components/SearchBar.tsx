import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
} from "react-native";
import { Search } from "lucide-react-native";

interface SearchBarProps {
  onSearch?: (city: string) => void;
  placeholder?: string;
}

interface SuggestionItem {
  id: string;
  name: string;
}

const SearchBar = ({
  onSearch = () => {},
  placeholder = "Search for a city...",
}: SearchBarProps) => {
  const [searchText, setSearchText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock suggestions - in a real app, these would come from an API
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([
    { id: "1", name: "New York" },
    { id: "2", name: "London" },
    { id: "3", name: "Tokyo" },
    { id: "4", name: "Paris" },
    { id: "5", name: "Sydney" },
  ]);

  const handleSearch = () => {
    if (searchText.trim()) {
      onSearch(searchText);
      setShowSuggestions(false);
      setSearchText("");  
    }
  };

  const handleTextChange = (text: string) => {
    setSearchText(text);

    // Show suggestions when user types
    if (text.length > 0) {
      setShowSuggestions(true);
      // Filter suggestions based on input
      // In a real app, this would call an API for city suggestions
      const filtered = suggestions.filter((item) =>
        item.name.toLowerCase().includes(text.toLowerCase()),
      );
      setSuggestions(filtered);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (city: string) => {
    setSearchText(city);
    onSearch(city);
    setShowSuggestions(false);
  };

  return (
    <View className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <View className="flex-row items-center px-4 py-3">
        <TextInput
          className="flex-1 text-gray-800 dark:text-white text-base"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={searchText}
          onChangeText={handleTextChange}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          onPress={handleSearch}
          className="ml-2 p-2 bg-blue-500 rounded-full"
        >
          <Search size={20} color="white" />
        </TouchableOpacity>
      </View>

      {showSuggestions && suggestions.length > 0 && (
        <View className="border-t border-gray-200 dark:border-gray-700 max-h-60">
          <FlatList
            data={suggestions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => selectSuggestion(item.name)}
                className="px-4 py-3 border-b border-gray-100 dark:border-gray-700"
              >
                <Text className="text-gray-800 dark:text-gray-200">
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default SearchBar;
