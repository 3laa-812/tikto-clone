import { TouchableOpacity, Text} from "react-native";

export default function ActionButton({ icon, label, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} className="items-center">
      <Text className="text-white text-4xl">{icon}</Text>
      {label && <Text className="text-white text-sm mt-1">{label}</Text>}
    </TouchableOpacity>
  );
}
