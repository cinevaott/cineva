import React, { useEffect, useState } from "react";
import {
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import VersionCheck from "react-native-version-check";

const AppUpdateChecker = () => {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [latestVersion, setLatestVersion] = useState("");

  useEffect(() => {
    const checkVersion = async () => {
      try {
        const latest = await VersionCheck.getLatestVersion(); // from store

        const current = VersionCheck.getCurrentVersion(); // from app
        alert(current);
        setLatestVersion(latest);

        const updateInfo = await VersionCheck.needUpdate({
          currentVersion: current,
          latestVersion: latest,
        });

        if (updateInfo.isNeeded) {
          setUpdateAvailable(true);
        }
      } catch (error) {
        console.log("Error checking update:", error);
      }
    };

    checkVersion();
  }, []);

  const openStore = async () => {
    //const url = await VersionCheck.getStoreUrl({ appID: 'com.yourapp.id' });
    Linking.openURL(
      Platform.OS === "ios"
        ? "itms-apps://apps.apple.com/app/idYOUR_APP_ID"
        : "market://details?id=com.yourapp.id"
    );
  };

  return (
    <>
      {updateAvailable && (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            height: "100%",
            width: "100%",
            left: 0,
            top: 0,
            backgroundColor: "#00101b",
            zIndex: 99999,
          }}
        >
          <Image
            source={require("../assets/images/react-logo-inside.png")}
            style={styles.image}
          />
          <Text
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.5)",
              marginBottom: 50,
            }}
          >
            New version {latestVersion} available!
          </Text>
          <TouchableOpacity onPress={openStore} style={styles.loginButton}>
            <Text style={styles.loginText}>Update Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

export default AppUpdateChecker;

const styles = StyleSheet.create({
  loginText: {
    fontFamily: "ClashGrotesk-Regular",
    fontSize: 14,
    color: "#ffffff",
  },
  loginButton: {
    width: 150,
    height: 45,
    backgroundColor: "#ff385c",
    color: "#ffffff",
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    paddingTop: 12,
  },
  image: {
    width: 130,
    height: 40,
    marginBottom: 10,
  },
});
