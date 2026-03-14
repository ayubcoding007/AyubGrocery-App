import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppContextProvider } from "./src/context/AppContext";
import RootLayout from "./src/layout/RootLayout";

const App = () => {
  return (
    <SafeAreaProvider>
      <AppContextProvider>
        <RootLayout />
      </AppContextProvider>
    </SafeAreaProvider>
  );
};

export default App;

