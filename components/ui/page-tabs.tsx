import { Ionicons } from "@expo/vector-icons";
import { useNavigationState } from "@react-navigation/native";
import * as NavigationBar from "expo-navigation-bar";
import { router } from "expo-router";
import * as SystemUI from "expo-system-ui";
import React, { useEffect } from "react";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PageTabs() {
  SystemUI.setBackgroundColorAsync("#001320ff");
  const insets = useSafeAreaInsets();
  const color = "rgba(255, 255, 255, 0.3)";
  const colorSelected = "#ff385c";
  const size = 20;

  const currentRoute = useNavigationState((state) => state.routes[state.index]);
  //alert(JSON.stringify(currentRoute));

  const goToMore = () => {
    router.push("/more");
  };

  const goToHome = () => {
    router.push("/main");
  };

  const goToSeries = () => {
    router.push("/web-series");
  };

  const goToSearch = () => {
    router.push("/search");
  };

  const goToMusic = () => {
    router.push("/music");
  };

  useEffect(() => {
    NavigationBar.setBehaviorAsync("overlay-swipe"); // full immersive
    NavigationBar.setVisibilityAsync("visible");
  }, []);

  return (
    <>
      <View style={[styles.tabRows, { bottom: insets.bottom }]}>
        {currentRoute.name === "main" ? (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToHome}
            delayPressIn={0}
          >
            <Ionicons name="home-outline" size={size} color={colorSelected} />
            <Text style={{ fontSize: 12, color: colorSelected }}>Home</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToHome}
            delayPressIn={0}
          >
            <Ionicons name="home-outline" size={size} color={color} />
            <Text style={{ fontSize: 12, color: color }}>Home</Text>
          </TouchableOpacity>
        )}

        {currentRoute.name === "web-series" ? (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToSeries}
            delayPressIn={0}
          >
            <Ionicons
              name="videocam-outline"
              size={size}
              color={colorSelected}
            />
            <Text style={{ fontSize: 12, color: colorSelected }}>Series</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToSeries}
            delayPressIn={0}
          >
            <Ionicons name="videocam-outline" size={size} color={color} />
            <Text style={{ fontSize: 12, color: color }}>Series</Text>
          </TouchableOpacity>
        )}

        {currentRoute.name === "search" ? (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToSearch}
            delayPressIn={0}
          >
            <Ionicons name="search-outline" size={size} color={colorSelected} />
            <Text style={{ fontSize: 12, color: colorSelected }}>Search</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToSearch}
            delayPressIn={0}
          >
            <Ionicons name="search-outline" size={size} color={color} />
            <Text style={{ fontSize: 12, color: color }}>Search</Text>
          </TouchableOpacity>
        )}

        {currentRoute.name === "music" ? (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToMusic}
            delayPressIn={0}
          >
            <Ionicons
              name="headset-outline"
              size={size}
              color={colorSelected}
            />
            <Text style={{ fontSize: 12, color: colorSelected }}>Music</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToMusic}
            delayPressIn={0}
          >
            <Ionicons name="headset-outline" size={size} color={color} />
            <Text style={{ fontSize: 12, color: color }}>Music</Text>
          </TouchableOpacity>
        )}

        {currentRoute.name === "more" ? (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToMore}
            delayPressIn={0}
          >
            <Ionicons name="list-outline" size={size} color={colorSelected} />
            <Text style={{ fontSize: 12, color: colorSelected }}>More</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.tabCells}
            onPress={goToMore}
            delayPressIn={0}
          >
            <Ionicons name="list-outline" size={size} color={color} />
            <Text style={{ fontSize: 12, color: color }}>More</Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  tabRows: {
    flexDirection: "row",
    flex: 1,
    width: "100%",
    height: 60,
    position: "absolute",
    bottom: 0,
    zIndex: 200000,
    left: 0,
    backgroundColor: "#001320ff",
    paddingTop: 12,
    paddingBottom: 15,
  },
  tabCells: {
    width: "20%",
    alignItems: "center",
  },
  tabCellsSelected: {
    width: "20%",
    alignItems: "center",
    color: "#ff385c",
  },
});
