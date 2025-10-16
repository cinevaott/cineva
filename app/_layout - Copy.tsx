import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  Theme,
  ThemeProvider,
} from "@react-navigation/native";
import * as Linking from 'expo-linking';
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";


export const unstable_settings = {
  anchor: "(tabs)", // Initial route
};


const prefix = Linking.createURL("/");

const linking = {
  prefixes: [prefix, "hulloor://"],
  config: {
    screens: {
      "(tabs)": {
        screens: {
          home: "home",
          profile: "profile",
          // add your tab screen routes here
        },
      },
      details: "details/:id",
      modal: "modal",
      // other screens here
    },
  },
};

export default function RootLayout() {
  const colorScheme = "dark";

  return (
    <ThemeProvider
      value={colorScheme === "dark" ? CustomDarkTheme : CustomDefaultTheme}
    >
      {/* Consistent StatusBar across app */} 
      <StatusBar style="light" backgroundColor="#001726" />

      <Stack linking={linking}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: '' }} />
      </Stack>
    </ThemeProvider>
  );
}

// (removed duplicate import)

const CustomDefaultTheme: Theme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: "#6200EE", // app’s main color
    background: "#FFFFFF", // page background
    card: "#F2F2F2", // header/tab background
    text: "rgba(0,0,0,0.5)", // text color
    border: "#E5E5E5",
    notification: "#FF4081",
  },
};

const CustomDarkTheme: Theme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: "rgba(255,255,255,0.5)",
    background: "#00101b",
    card: "#001726",
    text: "rgba(255,255,255,0.5)",
    border: "#272727",
    notification: "#FF80AB",
  },
};
