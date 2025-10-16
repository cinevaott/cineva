import { globalURL } from "@/constants/globalURL";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useLocalSearchParams } from "expo-router";
import * as ScreenOrientation from "expo-screen-orientation";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";

export default function HomeScreen() {
  //const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  //const videoRef = useRef<Video | null>(null);
  const { id } = useLocalSearchParams();


  const [videoId, setVideoId] = useState(""); // default video
  //const [input, setInput] = useState("");
  const playerRef = useRef(null);

 /*  const onChangeVideo = useCallback(() => {
    setVideoId(input);
  }, [input]); */

  // Lock screen orientation to LANDSCAPE on mount, revert to PORTRAIT on unmount
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  // Fetch video URL from backend
  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      try {
        const userId = await AsyncStorage.getItem("userId");

        if (!userId) {
          alert("Please login to continue.");
          setLoading(false);
          return;
        }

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
        const fetchedUrl = data.video?.[0]?.video_iframe;
        //alert(fetchedUrl);

        if (fetchedUrl) {
          setVideoId(fetchedUrl);
          //setVideoUrl(fetchedUrl);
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
          animation: "flip",
        }}
      />

      <View style={styles.container}>
        {/* {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={styles.loadingText}>Loading video...</Text>
          </View>
        )}

        {!loading && videoUrl && (
          <Video
            ref={videoRef}
            source={{ uri: videoUrl }}
            style={styles.video}
            useNativeControls
            resizeMode={ResizeMode.CONTAIN}
            isLooping
            isMuted={false}
            shouldPlay
            onLoad={() => {
              videoRef.current?.presentFullscreenPlayer();
            }}
          />
        )} */}
      {loading && (
        <YoutubePlayer
        ref={playerRef}
        height={250}
        play={true}
        videoId={videoId}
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
