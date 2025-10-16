import { Ionicons } from "@expo/vector-icons";
import NetInfo from "@react-native-community/netinfo";
import React, { useEffect, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

const OfflineNotice = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [slideAnim] = useState(new Animated.Value(-50));
  const [overlay, setOverlay] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) {
        setOverlay(false);
        // Hide banner
        Animated.timing(slideAnim, {
          toValue: -40,
          duration: 300,
          useNativeDriver: true,
        }).start();
        setIsConnected(true);
      } else {
        setOverlay(true);
        // Show banner
        Animated.timing(slideAnim, {
          toValue: 25,
          duration: 300,
          useNativeDriver: true,
        }).start();
        setIsConnected(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      <Animated.View
        style={[styles.container, { transform: [{ translateY: slideAnim }] }]}
      >
        <Ionicons
          name="wifi"
          size={18}
          color="#fff"
          style={{ marginRight: 6 }}
        />
        <Text style={styles.text}>No Internet Connection</Text>
      </Animated.View>
      {overlay && (
        <View
          style={{
            height: "100%",
            width: "100%",
            backgroundColor: "rgba(0,0,0,0.1)",
            position: "absolute",
            left: 0,
            top: 0,
          }}
        ></View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: 40,
    padding: 10,
    backgroundColor: "#ff4c4c",
    paddingVertical: 10,
    alignItems: "center",
    zIndex: 9999,
    elevation: 10,
    flexDirection: "row",
    textAlign: "center",
    alignContent: "center",
    alignSelf: "center",
    justifyContent: "center",
  },
  text: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
});

export default OfflineNotice;
