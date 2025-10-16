// File: app/favourite.tsx

import { globalURL, imageURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FavouriteScreen() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const color = "rgba(255,255,255,0.3)";

  const iconsize = 12;
  const iconcolor = "orange";

  const gotoDetails = (id: number) => {
    router.push(`/details/${id}`);
  };

  const gotoAddShorts = () => {
    router.push("/upload-shorts");
  };

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const userId = await AsyncStorage.getItem("userId");

        const response = await fetch(globalURL + "/my-music", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: userId }),
        });

        const data = await response.json();
        setItems(data.my_music || []);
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
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ width: "5%" }}
          >
            <Ionicons name="chevron-back" size={24} color={color} />
          </TouchableOpacity>
          <Text
            style={{
              color: color,
              fontSize: 16,
              fontWeight: "500",
              width: "45%",
            }}
          >
            My Shorts
          </Text>
          <TouchableOpacity onPress={gotoAddShorts} style={styles.loginButton}>
            <Text style={styles.loginText}>Upload Shorts</Text>
          </TouchableOpacity>
        </View>
        <StatusBar style="light" backgroundColor="#001726" />
        {/* <Text style={styles.pageTitle}>Wishlist</Text> */}
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollableContainer}>
            <View style={styles.searchedAreaHolder}>
              <View style={styles.searchedArea}>
                {items.length === 0 ? (
                  <View style={{ alignSelf: "center" }}>
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={gotoAddShorts}
                    >
                      <Ionicons
                        name="add"
                        size={50}
                        color="rgba(255,255,255,0.1)"
                        style={{ alignSelf: "center" }}
                      />
                      <Text
                        style={{
                          color: "rgba(255,255,255,0.2)",
                          alignSelf: "center",
                        }}
                      >
                        Add Shorts
                      </Text>
                    </TouchableOpacity>
                    <Text style={styles.emptyText}>
                      You dont have any shorts. Please press the above button to
                      add a shorts.
                    </Text>
                  </View>
                ) : (
                  items.map((item: any, index: number) => (
                    <TouchableOpacity
                      style={styles.searchedRow}
                      activeOpacity={0.3}
                      key={index}
                      onPress={() => gotoDetails(item?.id)} // fixed
                    >
                      {item.media_type === "video" && (
                        <View
                          style={[
                            styles.location_back_image,
                            { marginLeft: 10 },
                          ]}
                        >
                          <Image
                            source={{ uri: imageURL + item.image }}
                            style={styles.location_back_image}
                          />
                          <Ionicons
                            name="play"
                            size={iconsize}
                            color={iconcolor}
                            style={styles.s_icon}
                          />
                        </View>
                      )}
                      {item.media_type === "music" && (
                        <View
                          style={[
                            styles.location_back_image,
                            { marginLeft: 10 },
                          ]}
                        >
                          <Image
                            source={{ uri: imageURL + item.image }}
                            style={styles.location_back_image}
                          />
                          <Ionicons
                            name="musical-notes"
                            size={iconsize}
                            color={iconcolor}
                            style={styles.s_icon}
                          />
                        </View>
                      )}
                      {item.media_type === "shorts" && (
                        <View
                          style={[
                            styles.location_back_image,
                            { marginLeft: 10 },
                          ]}
                        >
                          <Image
                            source={{ uri: imageURL + item.image }}
                            style={styles.location_back_image}
                          />
                          <Ionicons
                            name="film"
                            size={iconsize}
                            color={iconcolor}
                            style={styles.s_icon}
                          />
                        </View>
                      )}
                      <View style={{ flexDirection: "column" }}>
                        <Text style={styles.searchedCell2}>
                          {item.product_name || "Unnamed Item"}
                        </Text>
                        <Text style={styles.searchedCell_rating}>
                          <Ionicons
                            name="star"
                            size={iconsize}
                            color={iconcolor}
                          />{" "}
                          <Text>
                            {item.rating ? item.rating : "0"} / 5{" "}
                            <Text style={styles.searchedCell_rating_num}>
                              ({item.rating_num !== null ? item.rating_num : 0})
                            </Text>
                          </Text>
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
                )}
              </View>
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
    color: "rgba(255,255,255,0.2)",
    fontSize: 14,
    textAlign: "center",
    marginTop: 50,
    paddingHorizontal: "15%",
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
  addButton: {
    flexDirection: "column",
    padding: 30,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 10,
    width: 150,
    height: 150,
    alignContent: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 100,
    backgroundColor: "rgba(255,255,255,0.01",
  },
  loginText: {
    fontFamily: "ClashGrotesk-Regular",
    fontSize: 14,
    color: "rgba(255,255,255,0.5)",
  },
  loginButton: {
    width: 140,
    height: 35,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 5,
    alignItems: "center",
    paddingTop: 7,
    marginTop: 0,
  },

  searchedAreaHolder: {
    margin: 15,
    marginBottom: 80,
  },
  searchedArea: {
    flexDirection: "column",
    elevation: 3,
    width: "100%",
    minHeight: 500,
  },
  searchedRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.02)",
    marginBottom: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  searchedCell1: {
    width: 40,
    height: 40,
    marginRight: 20,
    alignItems: "center",
    backgroundColor: "#ebebeb",
    borderRadius: 10,
    textAlign: "center",
    padding: 10,
    fontSize: 20,
  },
  searchedCell2: {
    width: "85%",
    marginTop: 16,
    fontSize: 16,
    color: "rgba(255,255,255,0.3)",
  },
  searchedCell_rating: {
    marginTop: 5,
    fontSize: 12,
    color: "#ff385c",
  },
  searchedCell_rating_num: {
    marginTop: 5,
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
  },
  location_back_icon: {
    width: 100,
    height: 100,
    alignSelf: "center",
    opacity: 0.1,
    marginRight: 15,
    borderRadius: 10,
  },
  location_back_image: {
    width: 100,
    height: 100,
    alignSelf: "center",
    opacity: 1,
    marginRight: 15,
    borderRadius: 10,
    position: "relative",
    alignContent: "center",
    textAlign: "center",
    justifyContent: "center",
  },
  s_icon: {
    width: 100,
    height: 100,
    fontSize: 30,
    color: "#ffffff",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    margin: "auto",
    alignSelf: "center",
    verticalAlign: "middle",
    alignContent: "center",
    justifyContent: "center",
    marginLeft: 30,
    opacity: 0.5,
  },
});
