import GradientButton from "@/components/gradientBUTTON";
import { globalURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Link, router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  let [username, setUsername] = useState("das.debashis30@gmail.com");
  let [password, setPassword] = useState("secret");
  //const [postList, setPostList] = useState([]);

  const color = "rgba(255,255,255,0.3)";

  //username = 'das.debashis30@gmail.com';
  //password = 'secret';

  const postData = async () => {
    try {
      console.log(username + "|" + password);
      const response = await fetch(globalURL + "/user_login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();
      //setPostList(data);
      if (data.status === true) {
        // store user data in local storage
        alert(data.userId);
        const id = await AsyncStorage.setItem("userId", data.userId.toString());
        alert(id);

        //await AsyncStorage.setItem('isLoggedIn', 'true');
      } else {
        setUsername("");
        setPassword("");
      }

      // clear form fields

      if (data.status === true) {
        // redirect after login success
        router.push("/main");
      } else {
        alert(data.message);
      }

      console.log("Response:", data);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  /* const goToLogin = () => {
    router.push("/login"); 
  } */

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
            Register
          </Text>
        </View>
        <StatusBar style="light" backgroundColor="#001726" />
        <View style={styles.container}>
          <Image
            source={require("../assets/images/react-logo-inside.png")}
            style={styles.image}
            contentFit="contain"
          />
          {/* <Text style={styles.textHeading}>REGISTER</Text> */}

          <TextInput
            style={styles.textInput}
            placeholder="Reference Id"
            placeholderTextColor="#aaa"
            value=""
          />

          <TextInput
            style={styles.textInput}
            placeholder="Enter Your Name"
            placeholderTextColor="#aaa"
            value=""
          />

          <TextInput
            style={styles.textInput}
            placeholder="Enter Username"
            placeholderTextColor="#aaa"
            value={username}
            onChangeText={setUsername}
          />

          <TextInput
            style={styles.textInput}
            placeholder="Enter Password"
            placeholderTextColor="#aaa"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />

          <TextInput
            style={styles.textInput}
            placeholder="Confirm Password"
            placeholderTextColor="#aaa"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />

          <GradientButton title="Register" onPress={postData} />

          <Text style={styles.alredyRegistered}>
            Already Registered?{" "}
            <Link style={styles.alredyRegisteredLink} href="/login">
              Tap Here
            </Link>
          </Text>

          {/* <TouchableOpacity style={styles.button} onPress={postData}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity> */}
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
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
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
  button: {
    backgroundColor: "yellow",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 4,
    width: 250,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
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
  alredyRegistered: {
    color: "rgba(255,255,255,0.5)",
    justifyContent: "flex-end",
    marginTop: 30,
    fontSize: 16,
  },
  alredyRegisteredLink: {
    color: "#ff385c",
    justifyContent: "flex-end",
    marginTop: 30,
    fontSize: 16,
  },
  orLogin: {
    color: "rgba(255, 255, 255, 0.5)",
    justifyContent: "flex-end",
    marginTop: 30,
    fontSize: 12,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#000", // assuming dark background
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
