import GradientButtonSmall from "@/components/gradientBUTTONSmall";
import PageTabs from "@/components/ui/page-tabs";
import { globalURL, imageURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

//const { height } = Dimensions.get("window");
/* const screenWidth = Dimensions.get("window").width;*/
const screenHeight = Dimensions.get("window").height;

export default function HomeScreen() {
  /*   const insets = useSafeAreaInsets(); */

  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(true);

  const [banner, setBanner] = useState<any[]>([]);
  const [bestsellers, setBestSellers] = useState<any[]>([]);
  const [favourites, setFavourites] = useState<any[]>([]);
  const [music_video, setMusicVideo] = useState<any[]>([]);
  const [horror, setHorror] = useState<any[]>([]);
  const [romance, setRomance] = useState<any[]>([]);
  const [drama, setDrama] = useState<any[]>([]);
  const [comedy, setComedy] = useState<any[]>([]);
  const [tv_series, settv_series] = useState<any[]>([]);
  const [news_channel, setnews_channel] = useState<any[]>([]);

  const iconcolor = "rgba(255, 85, 0, 1)";
  const iconsize = 12;

  //const [searchText, setSearchText] = useState<string>("");

  const scrollY = useRef(new Animated.Value(0)).current;
  //const prevScrollY = useRef(0);

  const headerTranslate = scrollY.interpolate({
    inputRange: [0, insets.top], // scroll range
    outputRange: [0, -50], // how far header moves
    extrapolate: "clamp",
  });

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const userId = await AsyncStorage.getItem("userId");
        const language = await AsyncStorage.getItem("language");
        //alert(userId + " | " + language);

        const response = await fetch(globalURL + "/home", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ language: language, userId: userId }),
        });

        const data = await response.json();
        setBanner(data.main_banner || []);
        setBestSellers(data.best_sellers || []);
        setFavourites(data.favourites || []);
        setMusicVideo(data.music_video || []);
        setComedy(data.comedy || []);
        setHorror(data.horror || []);
        setRomance(data.romance || []);
        setDrama(data.drama || []);
        settv_series(data.tv_series || []);
        setnews_channel(data.news_channel || []);
        
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHome();
  }, []);

  const gotoWishlist = () => {
    router.push("/favourite");
  };

  const goToHome = (e: any) => {
    router.push("/login");
  };

  const gotoDetails = (id: number) => {
    router.push(`/details/${id}`);
  };

  const goToProfile = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push(`/profile`);
    } else {
      router.push(`/login`);
    }
  };
  const gotoHome = () => {
    router.push(`/`);
  };

  const gotoWallet = async () => {
    const userId = Number(await AsyncStorage.getItem("userId"));
    if (userId) {
      router.push(`/wallet`);
    } else {
      router.push(`/login`);
    }
  };
  const handleSearch = (e: any) => {};

  const goToSearch = () => {
    router.push("/search");
  };

  const gotoMusicVideo = () => {
    router.push("/music");
  };

  const gotoGenres = (genres: string) => {
    //alert(genres);
    router.push({
      pathname: `/genres/[genres]`,
      params: { genres }
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          animation: "fade",
        }}
      />
      <SafeAreaView
        style={[
          styles.safeArea,
          { top: insets.top, height: screenHeight + insets.bottom },
        ]}
      >
        <StatusBar style="light" backgroundColor="#001726" />

        <Animated.View
          style={[styles.index_headerContainer, { top: headerTranslate }]}
        >
          <View style={styles.index_gridContainer}>
            <TouchableOpacity
              style={styles.index_locationContainer}
              onPress={gotoHome}
            >
              <Image
                source={require("../assets/images/react-logo-inside.png")}
                style={styles.index_logo}
              />
            </TouchableOpacity>
            <View
              style={[styles.index_gridItem, styles.index_w3, { height: 35 }]}
            >
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity
                  style={[
                    styles.sell_with_us,
                    {
                      height: 24,
                      marginTop: 3.5,
                      paddingLeft: 20,
                      paddingTop: 0,
                      backgroundColor: "#68004eff",
                      borderColor: "rgba(255,255,255,0.5)",
                    },
                  ]}
                  onPress={gotoWallet}
                >
                  <Ionicons
                    name="wallet-outline"
                    color="#ffffff"
                    size={16}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 50,
                      backgroundColor: "#68004eff",
                      alignItems: "center",
                      position: "absolute",
                      padding: 5,
                      borderWidth: 2,
                      borderColor: "rgba(255,255,255,0.5)",
                      marginTop: -5,
                      marginLeft: -4,
                    }}
                  />
                  <Text style={styles.sellText}>Wallet</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={goToProfile}>
                  <Image
                    source={require("../assets/images/profile-btn.png")}
                    style={styles.index_profileButton}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <Pressable style={styles.index_textBoxBg} onPress={goToSearch}>
            <TextInput
              style={styles.index_textBox}
              placeholder="Search for movies"
              placeholderTextColor="#888"
              value={""}
              onChangeText={handleSearch}
              onPress={goToSearch}
              readOnly={true}
            />
            <Image
              source={require("../assets/images/search-icon.png")}
              style={styles.index_searchIcon}
            />
          </Pressable>
        </Animated.View>

        <Animated.ScrollView
          contentContainerStyle={styles.index_scrollableContainer}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false } // height cannot use native driver
          )}
          scrollEventThrottle={16}
        >
          {/* <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={{
            flexGrow: 1,
            minHeight: height,
            paddingBottom: 60,
          }}
          bounces={false}
          scrollEnabled={true}
        > */}
          {loading ? (
            <View style={[styles.loaderContainer]}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          ) : (
            <View style={{ padding: 10, marginTop: 90 }}>
              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
                style={styles.top_band_scroller}
              >
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    All
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Short Films
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Web Seriess
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Feature Films
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Micro Series
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Music Video
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabs} onPress={goToHome}>
                  <Text
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}
                  >
                    Feature Films
                  </Text>
                </TouchableOpacity>
              </ScrollView>

              {/* Banner */}
              <View style={styles.gridContainer}>
                {banner[0]?.image && (
                  <Image
                    source={{ uri: imageURL + banner[0]?.image }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                )}
              </View>


              {/*News Channel */}


              {news_channel && (
                <>
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>News Channel</Text> 
                </View>
              </View>

              <ScrollView
                contentContainerStyle={[styles.scrollableContainerFavourites, {marginBottom:5}]}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {news_channel.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.wide_flexBox_square}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.wide_image_square}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
              </>
              )}

              {/*Trending */}
              <View style={[styles.flexHeadingContainer]}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Trending</Text>
                </View>
                {/* <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={gotoWishlist}
                  />
                </View> */}
              </View>

              <ScrollView
                contentContainerStyle={[styles.scrollableContainerFavourites, {marginBottom:0}]}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {bestsellers.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.wide_flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.wide_image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/*Tv Series */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Tv Series</Text>
                </View>
                {/* <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={gotoWishlist}
                  />
                </View> */}
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {tv_series.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.wide_flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.wide_image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Singers */}
              {/* <View style={styles.flexHeadingContainer}>
              <View style={styles.flexHeadingBoxLeft}>
                <Text style={styles.pageTitle}>Singers</Text>
              </View>
              <View style={styles.flexHeadingBoxRight}>
                <GradientButtonSmall title="View All" onPress={gotoWishlist} />
              </View>
            </View>

            <ScrollView
              contentContainerStyle={styles.scrollableContainerFavourites}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              snapToInterval={210}
              snapToAlignment="start"
              decelerationRate="fast"
              bounces={true}
              overScrollMode="never"
            >
              <View style={styles.flexContainer}>
                {favourites.map((row: any, index: number) => (
                  <View style={styles.singers_flexBox} key={index}>
                    <Image
                      source={{ uri: imageURL + row?.image }}
                      style={styles.singers_image}
                      resizeMode="cover"
                    />
                  </View>
                ))}
              </View>
            </ScrollView> */}

              {/* Favourites */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>My Favourites</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={gotoWishlist}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {favourites.map((row: any, index: number) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.flexBox}
                      activeOpacity={0.8}
                      onPress={() => gotoDetails(row?.id)} // fixed
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Music Video */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Music Video</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={gotoMusicVideo}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {music_video.map((row: any, index: number) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.flexBox}
                      activeOpacity={0.8}
                      onPress={() => gotoDetails(row?.id)} // fixed
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Horror */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Horror</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={() => gotoGenres("horror")}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {horror.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Romance */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Romance</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={() => gotoGenres("romance")}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {romance.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Drama */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Drama</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={() => gotoGenres("drama")}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {drama.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Comedy */}
              <View style={styles.flexHeadingContainer}>
                <View style={styles.flexHeadingBoxLeft}>
                  <Text style={styles.pageTitle}>Comedy</Text>
                </View>
                <View style={styles.flexHeadingBoxRight}>
                  <GradientButtonSmall
                    title="View All"
                    onPress={() => gotoGenres("comedy")}
                  />
                </View>
              </View>

              <ScrollView
                contentContainerStyle={styles.scrollableContainerFavourites}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={210}
                snapToAlignment="start"
                decelerationRate="fast"
                bounces={true}
                overScrollMode="never"
              >
                <View style={styles.flexContainer}>
                  {comedy.map((row: any, index: number) => (
                    <TouchableOpacity
                      style={styles.flexBox}
                      key={index}
                      onPress={() => gotoDetails(row?.id)}
                    >
                      {row?.global_price > 0 && (
                        <Ionicons
                          name="star"
                          size={iconsize}
                          color={iconcolor}
                          style={styles.paid}
                        />
                      )}
                      <Image
                        source={{ uri: imageURL + row?.image }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}
        </Animated.ScrollView>
        <PageTabs></PageTabs>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  top_band_scroller: {
    flexDirection: "row",
  },
  top_band: {
    width: "100%",
    padding: 10,
    height: 100,
    backgroundColor: "#00101b",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 10,
  },
  tabs: {
    height: 30,
    fontSize: 12,
    textAlign: "center",
    borderWidth: 1,
    borderRadius: 5,
    borderColor: "rgba(255,255,255,0.1)",
    marginRight: 10,
    padding: 5,
    borderBottomWidth: 1,
    paddingHorizontal: 15,
    backgroundColor: "rgba(255,255,255,0.01)",
  },
  paid: {
    position: "absolute",
    right: 5,
    top: 5,
    zIndex: 20,
  },

  safeArea: {
    /*  flex: 1, */
    backgroundColor: "#00101b",
  },
  pageTitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    marginBottom: 10,
  },
  scrollableContainerFavourites: {
    marginBottom: 20,
    paddingHorizontal: 0,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 0,
  },
  flexHeadingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 0,
    marginTop: 10,
    paddingHorizontal: 0,
  },
  flexHeadingBoxLeft: {
    width: "50%",
    alignItems: "flex-start",
  },
  flexHeadingBoxRight: {
    width: "50%",
    alignItems: "flex-end",
  },
  flexContainer: {
    flexDirection: "row",
    padding: 0,
    gap: 10,
  },
  flexBox: {
    width: 95,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },

  singers_flexBox: {
    width: 60,
    height: 60,
    overflow: "hidden",
    alignItems: "center",
    borderRadius: 100,
  },
  singers_image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },

  wide_flexBox: {
    width: 150,
    height: 90,
    overflow: "hidden",
    alignItems: "center",
    borderRadius: 5,
  },
  wide_flexBox_square: {
    width: 50,
    height: 50,
    overflow: "hidden",
    alignItems: "center",
    borderRadius: 5,
  },
  wide_image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },

  wide_image_square: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },

  index_textBox: {
    width: "90%",
    height: 50,
    borderRadius: 25,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    paddingHorizontal: 12,
    fontSize: 16,
    fontFamily: "ClashGrotesk-Regular",
  },
  index_searchIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    marginTop: 15,
    opacity: 0.5,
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

  index_gridItem1: {
    width: "50%",
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.01)",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "center",
  },
  index_gridItem: {
    width: "30%",
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.01)",
    borderRadius: 8,
    overflow: "hidden",
    alignItems: "flex-start",
  },
  index_w3: {
    width: "50%",
    alignItems: "flex-end",
  },
  index_profileButton: {
    width: 30,
    height: 30,
    opacity: 0.5,
  },
  index_locationContainer: {
    flexDirection: "row", // makes everything inline
    alignItems: "center", // vertically centers text and images
    marginTop: -15,
  },
  index_locationText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.5)",
    marginHorizontal: 5, // space between icons and text
    fontFamily: "ClashGrotesk-Regular",
  },
  index_boldTextHeavy: {
    fontWeight: "bold",
    fontSize: 20,
    width: "100%",
    fontFamily: "ClashGrotesk-bold",
  },
  index_boldText: {
    fontFamily: "ClashGrotesk-Regular",
  },
  index_locArrow: {
    width: 16,
    height: 16,
    opacity: 0.5,
  },
  index_downArrow: {
    width: 10,
    height: 10,
    marginLeft: 5,
  },
  location_icon: {
    fontSize: 32,
  },
  index_gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  index_headerContainer: {
    height: 120,
    backgroundColor: "#00101b",
    width: "100%",
    borderRadius: 0,
    borderTopLeftRadius: 0, // removes rounding on top-left corner
    borderTopRightRadius: 0, // keep right side rounded (optional)
    padding: 10,
    overflow: "hidden",
    position: "absolute",
    zIndex: 10, // ensures it stays above ScrollView
  },
  sell_with_us: {
    color: "#ffffff",
    flexDirection: "row",
    marginRight: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#780000",
    backgroundColor: "#780000",
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 3,
    shadowColor: "#000", // shadow color
    shadowOffset: { width: 0, height: 2 }, // offset of the shadow
    shadowOpacity: 0.2, // opacity
    shadowRadius: 0.1,
    opacity: 0.5,
  },
  sellText: {
    color: "rgba(255,255,255,0.8)",
    marginLeft: 10,
  },
  index_scrollableContainer: {
    /*     padding: 10,
     */ paddingBottom: 120,
    minHeight: "100%",
  },
  index_logo: {
    height: 40,
    width: 90,
  },
});
