import GradientButton from "@/components/gradientBUTTON";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Stack } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [selectedBoxes, setSelectedBoxes] = useState<number[]>([]);
  const [language, setLanguage] = useState<string[]>([]); // track selected labels

  const color = "rgba(255,255,255,0.3)";

  // Toggle selection of a box

  const toggleBox = (index: number) => {
    const selectedLabel = boxes[index].label;

    setSelectedBoxes((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index) // Unselect if already selected
          : [...prev, index] // Select new
    );

    setLanguage((prevLangs) =>
      prevLangs.includes(selectedLabel)
        ? prevLangs.filter((lang) => lang !== selectedLabel)
        : [...prevLangs, selectedLabel]
    );

    setTimeout(() => { console.log("Selected boxes:", language); }, 100);
    //console.log("Selected languages:", language);
  };

  const next = () => {
    alert("Languages Changed!");
    AsyncStorage.setItem('language', language.join(','));
    //router.push("/main");
  };

  const boxes = [
    { label: "বাংলা" },
    { label: "हिंदी" },
    { label: "English" },
    { label: "ଓଡିଆ" },
    { label: "অসমীয়া" },
    { label: "भोजपुरी" },
  ];

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          animation: "fade",
        }}
      />
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.tabHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={color} />
          </TouchableOpacity>
          <Text style={{ color: color, fontSize: 16, fontWeight: "500" }}>
            Change Language
          </Text>
        </View>

        <Image
          source={require("../assets/images/language-banner.jpg")}
          style={styles.headerImage}
          resizeMode="cover"
        />

        <ScrollView contentContainerStyle={styles.container}>
          <View style={{ padding: 16, width: "100%" }}>
            {/* <Text style={styles.title}>Select a language</Text>
 */}
            {chunkArray(boxes, 2).map((row, rowIndex) => (
              <View style={styles.row} key={rowIndex}>
                {row.map((box, colIndex) => {
                  const boxIndex = rowIndex * 2 + colIndex;
                  const isSelected = selectedBoxes.includes(boxIndex);

                  return (
                    <View key={boxIndex}>
                      <TouchableOpacity
                        style={[styles.box, isSelected && styles.selectedBox]}
                        onPress={() => toggleBox(boxIndex)}
                      >
                        <Text
                          style={[
                            styles.boxText,
                            isSelected && styles.selectedText,
                          ]}
                        >
                          {box.label}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            ))}

            <View style={styles.button}>
              <GradientButton title="Save" onPress={next} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

// Utility to chunk array into rows of N items
function chunkArray(array: any[], size: number) {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );
}

const boxWidth = (Dimensions.get("window").width - 48) / 2;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#00101b", // assuming dark background
  },
  headerImage: {
    width: "100%",
    height: 210,
    marginBottom: 20,
  },
  container: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 18,
    color: "rgba(255,255,255,0.5)",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  box: {
    width: boxWidth,
    height: 100,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
    borderColor: "rgba(2, 2, 2, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
  },
  selectedBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderColor: "rgba(255,255,255,0.3)",
  },
  boxText: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 18,
    fontWeight: "bold",
  },
  selectedText: {
    color: "#fff",
    fontWeight: "bold",
  },
  button: {
    width: 250,
    height: 50,
    borderRadius: 8,
    overflow: "hidden",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    alignSelf: "center",
  },
   tabHeader: {
    height: 55,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 20,
    borderBottomColor: "rgba(255,255,255,0.1)",
    backgroundColor: "#001320ff",
  },
});
