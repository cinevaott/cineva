// File: app/favourite.tsx

import { globalURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FavouriteScreen() {
  //const [items, setItems] = useState<any[]>([]);
  const [total, settotal] = useState(0);
  const [total_str, settotal_str] = useState<string>();
  const [loading, setLoading] = useState(true);

  const [visible, setVisible] = useState(false);

  const showAlert = () => setVisible(true);
  const hideAlert = () => setVisible(false);

  const color = "rgba(255,255,255,0.3)";

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const userId = await AsyncStorage.getItem("userId");

        const response = await fetch(globalURL + "/get_wallet", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: userId }),
        });

        const data = await response.json();
        console.log("Raw response:", data);
        console.log("Type of total_str:", typeof data.total_str);
        //alert(data.total_str);
        //alert(userId);
        settotal(data.total);
        settotal_str(data.total_str);
      } catch (error) {
        console.error("Error fetching favourites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, []);

  const gotoTransaction = () => {
    router.push("/transaction");
  };

  const gotoWithdrawalRequest = () => {
    if (total >= 100) {
      router.push("/withdrawal-request");
    } else {
      //alert('First time minimum balance of $100 is required to withdraw!');
      //Alert.alert("Warning", "First time minimum balance of $100 is required to withdraw!");
      showAlert();
    }
  };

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
            My Wallet
          </Text>
        </View>
        <StatusBar style="light" backgroundColor="#001726" />
        {/* <Text style={styles.pageTitle}>Wishlist</Text> */}
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollableContainer}>
            <Text
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: 20,
                marginBottom: 20,
              }}
            >
              Total Balance
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 30 }}>
              ${total_str}
            </Text>
            <TouchableOpacity
              onPress={gotoTransaction}
              style={styles.loginButton}
            >
              <Text style={styles.loginText}>View All Transaction</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={gotoWithdrawalRequest}
              style={styles.loginButton2}
            >
              <Text
                style={[styles.loginText, { color: "rgba(255,255,255,0.5)" }]}
              >
                Request for Withdrawal
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </SafeAreaView>
      {visible && (
        <View style={styles.modal}>
          <View style={styles.overlay}>
            <View style={styles.alertBox}>
              <Text style={styles.alertTitle}>⚠️ Failed</Text>
              <Text style={styles.alertMessage}>
                You need at least $100 to withdraw for the first time.
              </Text>

              <TouchableOpacity style={styles.okButton} onPress={hideAlert}>
                <Text style={styles.okText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 120,
    height: 170,
    borderRadius: 8,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#00101b",
  },
  pageTitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 18,
    paddingHorizontal: 16,
    paddingBottom: 0,
  },
  scrollableContainer: {
    paddingBottom: 20,
    flex: 1,
    justifyContent: "center",
    textAlign: "center",
    alignItems: "center",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 16,
  },
  gridItem: {
    width: "30%",
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
  },
  boxText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    fontWeight: "bold",
    padding: 8,
    textAlign: "center",
  },
  emptyText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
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
  loginText: {
    fontFamily: "ClashGrotesk-Regular",
    fontSize: 14,
    color: "#ffffff",
  },
  loginButton: {
    width: 190,
    height: 45,
    backgroundColor: "#ff385c",
    color: "#ffffff",
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    paddingTop: 12,
    marginTop: 30,
  },
  loginButton2: {
    width: 190,
    height: 45,
    backgroundColor: "#0d192bff",
    color: "rgba(255,255,255,0.3)",
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    paddingTop: 12,
    marginTop: 30,
  },

  /* --- ALERT STYLES --- */
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)", // dim background
    justifyContent: "center",
    alignItems: "center",
  },
  alertBox: {
    width: "80%",
    backgroundColor: "#001320",
    borderRadius: 10,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 5,
  },
  alertTitle: {
    color: "#ff385c",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  alertMessage: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 20,
  },
  okButton: {
    backgroundColor: "#ff385c",
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 6,
    width: 150,
  },
  okText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
    alignSelf: "center",
  },
  modal: {
    position: "absolute",
    width: "100%",
    height: "100%",
    left: 0,
    top: 0,
  },
});
