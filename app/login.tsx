import GradientButton from "@/components/gradientBUTTON";
import { globalURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Link, router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  //const [username, setUsername] = useState(""); // Dev only: "das.debashis30@gmail.com"
  //const [password, setPassword] = useState(""); // Dev only: "secret"
  let [username, setUsername] = useState("das.debashis30@gmail.com");
  let [password, setPassword] = useState("secret");
  const [loading, setLoading] = useState(false);

  const color = "rgba(255,255,255,0.3)";

  const postData = async () => {
    setLoading(true);
    try {
      const response = await fetch(globalURL + "/user_login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (data.status === true) {
        await AsyncStorage.setItem("userId", data.userId.toString());
        // Optional: mark user as logged in
        // await AsyncStorage.setItem('isLoggedIn', 'true');
        router.push("/main");
      } else {
        setUsername("");
        setPassword("");
        alert(data.message || "Invalid credentials");
      }

      console.log("Response:", data);
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          animation: "fade", // 👈 transition effect
        }}
      />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.tabHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={color} />
          </TouchableOpacity>
          <Text style={{ color: color, fontSize: 16, fontWeight: "500" }}>
            Login
          </Text>
        </View>
        <StatusBar style="light" backgroundColor="#001726" />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.container}>
            <Image
              source={require("../assets/images/react-logo-inside.png")}
              style={styles.image}
              contentFit="contain"
            />

            {/* <Text style={styles.textHeading}>LOGIN</Text> */}

            <TextInput
              style={styles.textInput}
              placeholder="Enter Username"
              placeholderTextColor="#aaa"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <TextInput
              style={styles.textInput}
              placeholder="Enter Password"
              placeholderTextColor="#aaa"
              value={password}
              secureTextEntry
              onChangeText={setPassword}
            />

            <GradientButton
              title={loading ? "Logging in..." : "Login"}
              onPress={postData}
            />

            {loading && (
              <ActivityIndicator
                size="small"
                color="#fff"
                style={{ marginTop: 10 }}
              />
            )}

            <Text style={styles.orLogin}>Forgot Password? Tap Here</Text>

            <Text style={styles.alredyRegistered}>
              Not yet registered?{" "}
              <Link href="/register" style={styles.alredyRegisteredLink}>
                Tap Here
              </Link>
            </Text>

            <Text style={styles.orLogin}>Or Login With</Text>
            <View>
              <Image
                source={require("../assets/images/facebook.png")}
                style={styles.fbimage}
                contentFit="contain"
              />

              <Image
                source={require("../assets/images/google.png")}
                style={styles.gimage}
                contentFit="contain"
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    padding: 50,
    flex: 1,
    backgroundColor: "#00101b",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 130,
    height: 100,
    marginBottom: 10,
  },
  textHeading: {
    fontSize: 15,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: 20,
  },
  textInput: {
    height: 40,
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 10,
    marginBottom: 20,
    borderColor: "rgba(255,255,255,0.2)",
    color: "#ffffff",
  },
  orLogin: {
    color: "rgba(255, 255, 255, 0.5)",
    marginTop: 30,
    fontSize: 12,
  },
  alredyRegistered: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 30,
    fontSize: 16,
  },
  alredyRegisteredLink: {
    color: "#ff385c",
    fontSize: 16,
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
    marginBottom: 0,
  },
  fbimage: {
    width: 40,
    height: 40,
    marginTop: 30,
    marginRight: 100,
  },
  gimage: {
    width: 40,
    height: 40,
    marginTop: -39,
    marginLeft: 100,
  },
  skip: {
    width: 50,
    height: 50,
    marginTop: -50,
    marginLeft: 100,
  },
});
