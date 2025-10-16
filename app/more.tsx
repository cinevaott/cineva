import PageTabs from "@/components/ui/page-tabs";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {

   const [loading, setLoading] = useState(false);

  const iconcolor = "#ff385c";
  const iconsize = 20;

  const gotoFavourite = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push("/favourite");
    } else {
      router.push(`/login`);
    }
  };

  const gotoWatchlist = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push("/watchlist");
    } else {
      router.push(`/login`);
    }
  };

  const gotoWallet = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push("/wallet");
    } else {
      router.push(`/login`);
    }
  };

  const gotoProfile = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push("/profile");
    } else {
      router.push(`/login`);
    }
  };

  const gotoSettings = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push(`/settings`);
    } else {
      router.push(`/login`);
    }
  };

  const gotoLanguage = () => {
    router.push("/change-language");
  };

  const gotoMyVideo = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push(`/my-videos`);
    } else {
      router.push(`/login`);
    }
  };

  const gotoMyMusic = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push("/my-music");
    } else {
      router.push(`/login`);
    }
  };

  const gotoMyShorts = async () => {
    const userId = Number(await AsyncStorage.getItem("userId")); 
    if (userId) {
      router.push("/my-shorts");
    } else {
      router.push(`/login`);
    }
  };

  const gotoWatchInfo = () => {
    router.push("/watch-info");
  };

  const gotoContactUs = () => {
    router.push("/contact-us");
  };

  const gotoDisclaimker = () => {
    router.push("/disclaimer");
  };

  const gotoPrivacyPolicy = () => {
    router.push("/privacy-policy");
  };

  const gotoRefundPolicy = () => {
    router.push("/refund-policy");
  };

  const gotoAboutUS = () => {
    router.push("/about-us");
  };

  const logout = async () => {
    await AsyncStorage.setItem("userId", "0");
    router.push("/");
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          animation: "fade",
        }}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={{ padding: 16, width: "100%" }}>
            <Text style={styles.title}>Select an option</Text>

            <View style={styles.gridContainer}>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoFavourite}
                delayPressIn={0}
              >
                <Ionicons
                  name="heart-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Favourite</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoWatchlist}
                delayPressIn={0}
              >
                <Ionicons
                  name="bookmark-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Watchlist</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoWallet}
                delayPressIn={0}
              >
                <Ionicons
                  name="wallet-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Wallet</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoProfile}
                delayPressIn={0}
              >
                <Ionicons
                  name="person-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoSettings}
                delayPressIn={0}
              >
                <Ionicons
                  name="settings-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Settings</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoLanguage}
                delayPressIn={0}
              >
                <Ionicons
                  name="globe-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Language</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoMyVideo}
                delayPressIn={0}
              >
                <Ionicons
                  name="play-circle-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Videos</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoMyMusic}
                delayPressIn={0}
              >
                <Ionicons
                  name="musical-notes-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Music</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoMyShorts}
                delayPressIn={0}
              >
                <Ionicons
                  name="film-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>My Shorts</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoAboutUS}
                delayPressIn={0}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>About Us</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoPrivacyPolicy}
                delayPressIn={0}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Privacy Policy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoDisclaimker}
                delayPressIn={0}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Disclaimer</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoRefundPolicy}
                delayPressIn={0}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Refund Policy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoWatchInfo}
                delayPressIn={0}
              >
                <Ionicons
                  name="cash-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Earn Watching Video</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.gridItem}
                onPress={gotoContactUs}
                delayPressIn={0}
              >
                <Ionicons
                  name="call-outline"
                  size={iconsize}
                  color={iconcolor}
                />
                <Text style={styles.boxText}>Contact Us</Text>
              </TouchableOpacity>
            </View>
            <View style={{ height: 250 }}></View>
            <TouchableOpacity
              onPress={logout}
            ><Text style={{color:"rgba(255,255,255,0.3)", marginTop:30, alignSelf:"center"}}>{loading ? "Logging Out..." : "Logout"}</Text></TouchableOpacity>
            <View style={{ height: 150 }}></View>
          </View>
        </ScrollView>
        <PageTabs></PageTabs>
      </SafeAreaView>
    </>
  );
}

const boxWidth = (Dimensions.get("window").width - 48) / 2;

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 5,
  },
  gridItem: {
    width: "30%",
    marginBottom: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
    padding: 15,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#00101b",
  },
  headerImage: {
    width: "100%",
    height: 130,
    marginBottom: 20,
  },
  container: {
    paddingBottom: 20,
  },
  title: {
    fontSize: 14,
    color: "rgba(255,255,255,0.3)",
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
    backgroundColor: "rgba(255,255,255,0.02)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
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
    fontSize: 14,
    alignItems: "center",
    textAlign: "center",
    marginTop: 8,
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
});
