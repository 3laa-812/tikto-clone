import { View } from "react-native";

export default function Loader() {
  return (
    <View className="flex-1 bg-gray-800 animate-pulse items-center justify-center">
      <View className="w-32 h-32 bg-gray-600 rounded-lg" />
    </View>
  );
}
