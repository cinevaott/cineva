import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  // Check if language is already set

  useEffect(() => {
    const fetchLanguage = async () => {
      try {
        const language = await AsyncStorage.getItem("language");
        //alert('Language:'+ language);
        if (language !== null) {
          router.push("/main");
        }else{
          router.push("/set-language");
        }
        // You can set state here, like setLanguage(language);
      } catch (error) {
        console.error("Error reading language from storage:", error);
      }
    };

    fetchLanguage();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false, // hide the default header
          animation: "fade",
        }}
      />
      <SafeAreaView style={styles.safeArea}></SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000", // assuming dark background
  },
  
});
