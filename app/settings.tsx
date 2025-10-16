// File: app/favourite.tsx

import { globalURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FavouriteScreen() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

   const color = "rgba(255,255,255,0.3)";

  const gotoDetails = (id: number) => {
    router.push(`/details/${id}`);
  };

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const response = await fetch(globalURL + "/favourites", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();
        setItems(data.favourites || []);
      } catch (error) {
        console.error("Error fetching favourites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavourites();
  }, []);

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
            Settings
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
          <Text style={{alignSelf:"center", color:"rgba(255,255,255,0.5)", marginTop:"30%"}}>COMING SOON</Text>
        </ScrollView>
      )}
    </SafeAreaView>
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
});
