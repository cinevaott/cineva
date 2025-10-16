// File: app/favourite.tsx

import { globalURL } from "@/constants/globalURL";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import RenderHtml from "react-native-render-html";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function FavouriteScreen() {
  const [loading, setLoading] = useState(true);

  const [pageTitle, setpageTitle] = useState("");
  const [pageContents, setpageContents] = useState("");

  const [youtubeUrl, setyoutubeUrl] = useState<any>();

  const color = "rgba(255,255,255,0.3)";

  //let match = "";
  //let youtubeUrl = ""; // URL or null if not found

  const { width } = useWindowDimensions();

  const fetchPage = async () => {
    try {
      const response = await fetch(globalURL + "/page", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug: "Watch-Information" }),
      });

      const data = await response.json();
      setpageTitle(data.page[0].title);
      setpageContents(data.page[0].contents);

      // Extract iframe src manually
      const youtubeUrlMatch = await data.page[0].contents.match(/url="([^"]+)"/);
      setyoutubeUrl(await youtubeUrlMatch ? youtubeUrlMatch[1] : null);

      //alert(data.page[0].contents);

      //alert(data.page[0].contents);
    } catch (error) {
      console.error("Error fetching favourites:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPage();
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
            {pageTitle.toUpperCase()}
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
            <View style={{ padding: 15 }}>
              {youtubeUrl && (
                <View style={{ height: "100%", marginVertical: 10, width:"100%" }}>
                  <WebView
            source={{ uri: youtubeUrl }} // replace with your website
            style={{ flex: 1, marginTop: 20, backgroundColor:"#000000", height:600 }}
            originWhitelist={['*']}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsInlineMediaPlayback={true} // iOS
            mediaPlaybackRequiresUserAction={false} // Android
            scalesPageToFit={false}
            scrollEnabled={false}
            containerStyle={{ backgroundColor: '#000000' }}
            injectedJavaScript={`
              document.body.style.backgroundColor = "#000000";
              document.documentElement.style.backgroundColor = "#000000";
            `}
          />
                </View>
              )}
              <RenderHtml
                contentWidth={width}
                source={{
                  html: pageContents.replace(/<iframe.*?<\/iframe>/, ""),
                }}
                baseStyle={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}
                tagsStyles={{
                  h1: {
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 14,
                    fontWeight: "bold",
                  },
                  p: { color: "rgba(255,255,255,0.4)", fontSize: 12 },
                }}
                classesStyles={{
                  highlight: {
                    color: "#00ff00",
                    fontSize: 18,
                    fontWeight: "bold",
                    margin: 10,
                    height: "100%",
                    flex: 1,
                  },
                }}
              />
            </View>
            {/* <WebView
            originWhitelist={['*']}
            source={{ html: pageContents }}
            style={{ flex: 1, backgroundColor:"#00101b", color:"#ffffff" }}
          /> */}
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
