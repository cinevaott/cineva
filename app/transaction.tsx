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
  const [items, setItems] = useState<any[]>([]);
  const [total, settotal] = useState<any>();
  const [usd, setUSD] = useState<any>();
  const [nameWidth, setNameWidth] = useState<any>();
  const [loading, setLoading] = useState(false);

  const color = "rgba(255,255,255,0.3)";

  useEffect(() => {
    const fetchFavourites = async () => {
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
        //alert(data.usd);
        settotal(data.total || 0);
        setItems(data.wallet || []);
        setUSD(data.usd || 0);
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
            All Transaction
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
            <View style={styles.table}>
              {/* Header Row */}
              <View style={[styles.row, styles.headerRow]}>
                <Text style={[styles.cell, styles.headerText]}>Date</Text>
                <Text style={[styles.cell, styles.headerText]}>Info</Text>
                <Text style={[styles.cell, styles.headerText]}>Credit ($)</Text>
                <Text style={[styles.cell, styles.headerText]}>Debit ($)</Text>
              </View>

              {/* Data Rows */}
              {items.map((row: any, index: number) => ( 
                <View style={styles.row} key={index}>
                  <Text style={[styles.cell, { width: "70%" }]}>{row.date_time}</Text>
                  <Text style={[styles.cell, { width: "70%" }]}>{row.info}</Text>
                  <Text style={[styles.cell, { width: "15%" }]}>
                    {row.type === 0 ? row.amount : ""}
                  </Text>
                  <Text style={[styles.cell, { width: "15%" }]}>
                    {row.type === 1 ? row.amount : ""}
                  </Text>
                </View>
              ))}  

              {/* <View style={styles.row}>
                <Text style={styles.cell}>Priya</Text>
                <Text style={styles.cell}>28</Text>
                <Text style={styles.cell}>Mumbai</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.cell}>Amit</Text>
                <Text style={styles.cell}>31</Text>
                <Text style={styles.cell}>Delhi</Text>
              </View> */}
            </View>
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
    marginTop:-10,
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
  table: {
    width:"100%",
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
    margin: 16,
  },
  row: {
    flexDirection: 'row',
  },
  headerRow: {
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  cell: {
    flex: 1,
    padding: 10,
    width:"auto",
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
    textAlign: 'center',
    color:"rgba(255,255,255,0.2)"
  },
  headerText: {
    color:"rgba(255,255,255,0.2)"
  },
});
