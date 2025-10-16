import { globalURL } from "@/constants/globalURL";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as NavigationBar from 'expo-navigation-bar';
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from "react-native";
import { WebView } from 'react-native-webview';

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [videoUrl, setVideoUrl] = useState('');
  const { id } = useLocalSearchParams();
  const [pageLink, setPageLink] = useState('');

  const webviewRef = useRef<WebView>(null);

  const injectedScript = '';

  // Lock screen orientation to LANDSCAPE on mount, revert to PORTRAIT on unmount
useEffect(() => {
    // Hide the navigation bar
    NavigationBar.setVisibilityAsync('hidden');
    NavigationBar.setBackgroundColorAsync('#000000'); // black
  }, []);

  // Fetch video URL from backend
  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      try {
        const userId = await AsyncStorage.getItem("userId");

        /* if (!userId) {
          alert("User ID not found.");
          setLoading(false);
          return;
        } */

        const response = await fetch(`${globalURL}/get_video`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ product_id: id, userId: userId }),
        });

        if (!response.ok) {
          throw new Error("Network response was not ok.");
        }

        const data = await response.json();
        const fetchedUrl = data.video?.[0]?.video_iframe_trailer;
        //alert(fetchedUrl);
        setPageLink('https://www.cineva.co.in/yt-iframe.php?yid='+fetchedUrl); 

        if (fetchedUrl) {
          setVideoUrl(fetchedUrl);

          const jsCode = `
            document.body.innerHTML = '<h1>Value received: ${fetchedUrl}</h1>';
            true;
          `;
          webviewRef.current?.injectJavaScript(jsCode);

        } else {
          console.warn("No video URL found in the response.");
        }
      } catch (error) {
        console.error("Error fetching video:", error);
        alert("Failed to load video. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          animation: "fade",
        }}
      />
      <StatusBar hidden={true} />
      <View style={styles.container}>
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={styles.loadingText}>Loading video...</Text>
          </View>
        )}

        {!loading && videoUrl && (
          <WebView
            ref={webviewRef}
            source={{ uri: pageLink }} // replace with your website
            style={{ flex: 1, marginTop: 20, backgroundColor:"#000000" }}
            originWhitelist={['*']}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsInlineMediaPlayback={true} // iOS
            mediaPlaybackRequiresUserAction={false} // Android
            injectedJavaScriptBeforeContentLoaded={injectedScript}
            scalesPageToFit={false}
            scrollEnabled={false}
            containerStyle={{ backgroundColor: '#000000' }}
            injectedJavaScript={`
              document.body.style.backgroundColor = "#000000";
              document.documentElement.style.backgroundColor = "#000000";
            `}
          />
        )}

        {!loading && !videoUrl && (
          <Text style={styles.errorText}>No video available.</Text>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000", // assuming dark background
  },
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  video: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#fff",
    fontSize: 16,
  },
  errorText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
});
