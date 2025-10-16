import { globalURL, imageURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, TouchableOpacity, View } from "react-native";

export default function CheckAdvertisement() {
  const [isAdVisible, setisAdVisible] = useState(false);
  const [advertisement, setAdvertisement] = useState("");

  const iconsize = 16;
  const iconcolor = "white";

  useEffect(() => {
    const checkAd = async () => {
      //alert('hello');

      try {
        const adView = await AsyncStorage.getItem("adView");
        if (adView !== "viewed") {
          const response = await fetch(globalURL + "/cineva_advertisement", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: null, 
          });

          const data = await response.json();  
          setAdvertisement(data.ad[0].image || []);
          setisAdVisible(true);
          //alert(imageURL + advertisement);

          //alert(JSON.stringify(data.ad[0].image));
        }
      } catch (error) {
        console.error("Error fetching music video:", error);
      } finally {
        //setLoading(false);
      }
    };

    checkAd();
  }, []);

  const gotoWatchInfo = async () => {
    await AsyncStorage.setItem("adView", "viewed");
    setisAdVisible(false);
    router.push("/watch-info"); 
    
  };

  const closeAd = async () => {
    await AsyncStorage.setItem("adView", "viewed");
    setisAdVisible(false);
  };

  return (
    <>
      {isAdVisible && (
        <View style={styles.ad_overlay}>
          <Pressable onPress={gotoWatchInfo}>
            <View style={styles.image}>
              <TouchableOpacity onPress={closeAd} style={styles.s_icon}>
                <Ionicons name="close" size={iconsize} color={iconcolor} />
              </TouchableOpacity>

              <Image
                source={{ uri: imageURL + advertisement }}
                style={styles.image}
              />
            </View>
          </Pressable> 
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  ad_overlay: {
    width: "100%",
    height: "100%",
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
    position: "absolute",
    zIndex: 9999999,
    backgroundColor: "rgba(0,0,0,0.5)",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 350,
    height: 540,
    alignSelf: "center",
    verticalAlign: "middle",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  s_icon: {
    position: "absolute",
    right: 10,
    top: 10,
    zIndex: 99999,
  },
});
