import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation";
import StackNavigator from "./src/navigation/StackNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Chamar o NavigationContainer */}
      {/* Chamar o Componente do navigation/index.js */}
      <NavigationContainer>
        <AppNavigator></AppNavigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
