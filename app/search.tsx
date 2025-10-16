import PageTabs from "@/components/ui/page-tabs";
import { globalURL, imageURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import { Stack, router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LocationScreen() {
  const [items, setItems] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [isSearched, setIsSearched] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);

  const iconsize = 12;
  const iconcolor = "orange";

  const opacity = useRef(new Animated.Value(1)).current;
  const typingTimeout = useRef<number | null>(null);

  // 🔹 Fetch search results

  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Focus the TextInput when the component mounts
    const timeout = setTimeout(() => {
      inputRef.current?.focus(); // Focus the input
      //Keyboard.dismiss();          // Optional: dismiss any existing keyboard first
    }, 100); // small delay ensures UI is ready

    return () => clearTimeout(timeout);
  }, []);

  const search = async (text: string) => {
    /* if (!text.trim()) {
      setItems([]);
      setIsNotFound(false);
      setIsSearched(false);
      return;
    }
 */
    //alert(text);

    try {
      const response = await fetch(globalURL + "/my-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ searchText: text }),
      });

      /* const contentType = response.headers.get("content-type"); */

      // Ensure response is JSON
      /* if (!contentType || !contentType.includes("application/json")) {
        const rawText = await response.text();
        console.error("Not a JSON response:", rawText);
        setIsNotFound(true);
        setIsSearched(false);
        return;
      } */

      const data = await response.json();
      //console.log("Response:", data);

      // Ensure structure matches backend
      if (data.products && Array.isArray(data.products)) {
        setItems(data.products);
        setIsNotFound(data.products.length === 0);
        setIsSearched(data.products.length > 0);
      } else {
        setItems([]);
        setIsNotFound(true);
        setIsSearched(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsNotFound(true);
      setIsSearched(false);
    }
  };

  // 🔹 Debounced search handler
  const handleSearch = (text: string) => {
    setSearchText(text);

    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }

    typingTimeout.current = setTimeout(() => {
      search(text);
    }, 500);
  };

  useEffect(() => {
    const text = "";
    search(text);
  }, []);

  const gotoDetails = (id: number) => {
    router.push(`/details/${id}`);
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
        {/* 🔍 Search Bar */}
        <View style={styles.top_holder}>
          <View style={styles.index_textBoxBg}>
            <TextInput
              style={styles.index_textBox}
              placeholder="Search for media"
              placeholderTextColor="rgba(255,255,255,0.2)"
              value={searchText}
              onChangeText={handleSearch}
              ref={inputRef}
              autoFocus={true} // optional, works on iOS
            />
            <Image
              source={require("../assets/images/search-icon.png")}
              style={styles.index_searchIcon}
            />
          </View>
        </View>

        {/* Default background when no search */}
        {!isSearched && !isNotFound && (
          <Animated.View style={[{ opacity }, styles.centeredView]}>
            <Image
              source={require("../assets/images/location-back.png")}
              style={styles.location_back_icon}
            />
            <Text style={styles.loginTextLight}>
              Type in the above textbox to search video / audio
            </Text>
          </Animated.View>
        )}

        {/* Not found message */}
        {isNotFound && (
          <View style={styles.centeredView}>
            <Image
              source={require("../assets/images/location-not-found-back.png")}
              style={styles.location_back_icon}
            />
            <Text style={styles.loginTextLight}>
              Uh Oh! We couldn&apos;t find this item
            </Text>
            <Text style={styles.loginTextBold}>
              Try searching for another item
            </Text>
          </View>
        )}

        {/* Search results */}
        {isSearched && (
          <ScrollView>
            <View style={styles.searchedAreaHolder}>
              <Text style={styles.searcResultText}>SEARCH RESULT</Text>
              <View style={styles.searchedArea}>
                {items.map((item: any, index: number) => (
                  <TouchableOpacity
                    style={styles.searchedRow}
                    activeOpacity={0.3}
                    key={index}
                    onPress={() => gotoDetails(item?.id)} // fixed
                  >
                    {item.media_type === "video" && (
                      <View
                        style={[styles.location_back_image, { marginLeft: 10 }]}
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
                        style={[styles.location_back_image, { marginLeft: 10 }]}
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
                        style={[styles.location_back_image, { marginLeft: 10 }]}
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
                ))}
              </View>
            </View>
          </ScrollView>
        )}

        {/* Bottom Navigation */}
        <PageTabs />
      </SafeAreaView>
    </>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#00101b",
  },
  top_holder: {
    padding: 20,
  },
  index_textBoxBg: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 10,
  },
  index_textBox: {
    width: "90%",
    height: 50,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "rgba(255,255,255,0.5)",
  },
  index_searchIcon: {
    width: 20,
    height: 20,
    marginTop: 15,
  },
  centeredView: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: 250,
    position: "absolute",
    width: "100%",
    left: 0,
    right: 0,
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
  loginTextLight: {
    fontSize: 14,
    fontFamily: "ClashGrotesk-Regular",
    color: "rgba(255,255,255,0.2)",
    marginTop: 20,
    marginBottom: 10,
    textAlign: "center",
    width: 200,
  },
  loginTextBold: {
    fontSize: 20,
    color: "rgba(255,255,255,0.3)",
    alignSelf: "center",
    width: "70%",
    marginBottom: 30,
    textAlign: "center",
    fontWeight: "bold",
  },
  searcResultText: {
    color: "rgba(255,255,255,0.3)",
    marginBottom: 10,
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
});
