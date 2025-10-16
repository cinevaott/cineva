import GradientButton from "@/components/gradientBUTTON";
import { globalURL, imageURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as NavigationBar from "expo-navigation-bar";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import RenderHtml from "react-native-render-html";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const value = useLocalSearchParams();
  const id = value.id;

  const color = "rgba(255,255,255,0.3)";

  const [details, setDetails] = useState<any[]>([]);
  const [castCrew, setcastCrew] = useState<any[]>([]);
  const [similar, setsimilar] = useState<any[]>([]);
  const [suggested, setsuggested] = useState<any[]>([]);
  const [wishlisted, setWishlisted] = useState(false);
  const [player_type, setplayertype] = useState("");

  useEffect(() => {
    NavigationBar.setVisibilityAsync("visible");
    NavigationBar.setBehaviorAsync("inset-swipe");
    NavigationBar.setBackgroundColorAsync("#000000");
  }, []);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const language = await AsyncStorage.getItem("language");

        const response = await fetch(globalURL + "/product_details", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: id,
            language: language,
          }),
        });

        const data = await response.json();

        setDetails(data.product_details);
        setcastCrew(data.cast_crew);
        setsimilar(data.similar_products_list);
        setsuggested(data.suggested_products_list);
        setplayertype(data.product_details[0].player_type);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchDetails();
  }, [id]);

  const addToWishlist = async (id: any) => {
    const userId = await AsyncStorage.getItem("userId");

    const response = await fetch(globalURL + "/add_to_fav", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product_id: id, userId: userId }),
    });

    const data = await response.json();
    if (data.status === true) {
      setWishlisted(true);
    } else {
      alert(data.message || "Failed to add to wishlist");
    }
  };

  const checkWishlist = async (id: any) => {
    const userId = await AsyncStorage.getItem("userId");

    const response = await fetch(globalURL + "/check_fav", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product_id: id, userId: userId }),
    });

    const data = await response.json();
    if (data.status === true) {
      setWishlisted(true);
    } else {
      setWishlisted(false);
    }
  };

  useEffect(() => {
    checkWishlist(id);
  }, [id]);

  const playVideo = async (id: any) => {
    const userId = await AsyncStorage.getItem("userId");

    let paid = 0;

    const response = await fetch(globalURL + "/get_video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product_id: id, userId: userId }),
    });

    const data = await response.json();

    if (data.video[0].global_price > 0 && data.paid[0].paid === 0) {
      paid = 0;
    } else {
      paid = 1;
    }

    if (paid === 1) {
      if (data.video[0].player_type === "mux") {
        router.push(`/details/video-full/${id}`);
      }
      if (data.video[0].player_type === "youtube") {
        router.push(`/details/video-full-yt/${id}`);
      }
    } else {
      router.push(`/payment/${id}`);
    }
  };

  const playTrailer = async (id: any) => {
    if (player_type === "mux") {
      router.push(`/details/video-trailer/${id}`);
    }
    if (player_type === "youtube") {
      router.push(`/details/video-trailer-yt/${id}`);
    }
  };

  const gotoDetails = (id: number) => {
    router.push(`/details/${id}`);
  };

  const { width } = useWindowDimensions();

  const tagsStyles = {
    body: { color: "black" },
    h1: { color: "blue" },
    p: { color: "gray" },
    strong: { color: "red" },
    a: { color: "blue", textDecorationLine: "underline" as "underline" },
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
            Details
          </Text>
        </View>
        <ScrollView>
          <View style={{ paddingHorizontal: 15, paddingTop: 20 }}>
            {/* Video Image with Trailer Play Button */}
            <View style={styles.image}>
              <Image
                source={{ uri: imageURL + details[0]?.image }}
                style={styles.image}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.image_in}
                onPress={() => playTrailer(details[0]?.id)}
              >
                <Image
                  source={require("../../assets/images/play.png")}
                  style={{ width: 60, height: 60 }}
                />
                <Text style={{ color: "#cccccc", textAlign: "center" }}>
                  Watch Trailer
                </Text>
              </TouchableOpacity>
            </View>

            {/* Video Name & Ratings */}
            <View>
              <Text style={styles.h1}>
                {details[0]?.product_name || "Missing Name"}
              </Text>
            </View>
            <View>
              <Text style={styles.h6}>
                <Ionicons name="star" size={12} color="gold" />{" "}
                {details[0]?.rating || "0"} / 5.00 (
                {details[0]?.rating_num || "0"} Reviews)
              </Text>
            </View>

            {/* Share & Wishlist */}
            <View style={styles.share_band}>
              {wishlisted ? (
                <View
                  style={[
                    styles.share_band_tabs,
                    { backgroundColor: "rgba(255,255,255,0.1)" },
                  ]}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <Ionicons name="checkmark" size={20} color={color} />
                    <Text style={{ color: color }}>Added to Wishlist</Text>
                  </View>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.share_band_tabs}
                  onPress={() => addToWishlist(details[0]?.id)}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <Ionicons name="add" size={20} color={color} />
                    <Text style={{ color: color }}>Wishlist</Text>
                  </View>
                </TouchableOpacity>
              )}

              <TouchableOpacity style={styles.share_band_tabs}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Ionicons
                    name="share-social-outline"
                    size={20}
                    color={color}
                  />
                  <Text style={{ color: color }}>Share</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Play Video Button */}
            <GradientButton
              title="Play Video"
              onPress={() => playVideo(details[0]?.id)}
            />

            {/* Cast & Crew */}
            {castCrew.length > 0 && (
              <>
                <Text style={styles.pageTitle}>Cast & Crew</Text>
                <ScrollView
                  contentContainerStyle={styles.scrollableContainerFavourites}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                >
                  <View style={styles.flexContainer}>
                    {castCrew.map((row: any, index: number) => (
                      <View style={styles.singers_flexBox} key={index}>
                        <Image
                          source={{
                            uri:
                              imageURL + row?.image ||
                              "/assets/images/user.jpg",
                          }}
                          style={styles.singers_image}
                          resizeMode="cover"
                        />
                        <Text
                          style={{
                            fontSize: 11,
                            color: "#cccccc",
                            marginTop: 10,
                          }}
                        >
                          {row?.cast_crew || "Missing Name"}
                        </Text>
                        <Text style={{ fontSize: 9, color: "#cccccc" }}>
                          {row?.role || "Missing Role"}
                        </Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </>
            )}

            {/* Description */}
            {details[0]?.package_includes && (
              <View style={{ marginBottom: 0, marginTop: 20 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "bold",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Description
                </Text>
                <RenderHtml
                  contentWidth={width}
                  source={{ html: details[0]?.package_includes }}
                  tagsStyles={tagsStyles}
                />
              </View>
            )}

            {/* Similar Videos */}
            <View style={styles.flexHeadingContainer}>
              <Text style={styles.pageTitle}>Similar Videos</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollableContainerFavourites}
            >
              <View style={styles.flexContainer}>
                {similar.map((row: any, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.flexBox}
                    activeOpacity={0.8}
                    onPress={() => gotoDetails(row?.id)}
                  >
                    <Image
                      source={{ uri: imageURL + row?.image }}
                      style={styles.image2}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Suggested Videos */}
            <View style={styles.flexHeadingContainer}>
              <Text style={styles.pageTitle}>Suggested Videos</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollableContainerFavourites}
            >
              <View style={styles.flexContainer}>
                {suggested.map((row: any, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.flexBox}
                    activeOpacity={0.8}
                    onPress={() => gotoDetails(row?.id)}
                  >
                    <Image
                      source={{ uri: imageURL + row?.image }}
                      style={styles.image2}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={{ height: 100 }}></View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#00101b",
  },
  h1: {
    fontSize: 16,
    color: "rgba(255,255,255,0.5)",
    paddingTop: 20,
  },
  h6: {
    fontSize: 10,
    color: "rgba(255,255,255,0.5)",
    paddingBottom: 10,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    position: "relative",
    overflow: "hidden",
  },
  image2: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  image_in: {
    width: "100%",
    height: "100%",
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 9999,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  share_band: {
    flexDirection: "row",
    gap: 10,
    paddingVertical: 20,
    height: 60,
    marginBottom: 20,
  },
  share_band_tabs: {
    height: 40,
    width: "48.5%",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  pageTitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    marginBottom: 10,
    marginTop: 20,
  },
  flexContainer: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 20,
  },
  singers_flexBox: {
    width: 80,
    alignItems: "center",
  },
  singers_image: {
    width: 60,
    height: 60,
    borderRadius: 100,
  },
  flexHeadingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 20,
  },
  flexBox: {
    width: 95,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
  },
  tabHeader: {
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 20,
    borderBottomColor: "rgba(255,255,255,0.1)",
    backgroundColor: "#001320ff",
  },
  scrollableContainerFavourites: {},
});
