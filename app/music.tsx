// File: app/favourite.tsx

import PageTabs from "@/components/ui/page-tabs";
import { globalURL, imageURL } from "@/constants/globalURL";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { router, Stack } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useLayoutEffect, useState } from 'react';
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

  /* const insets = useSafeAreaInsets(); */
  const color = "rgba(255,255,255,0.3)";

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Music Video",
    });
  }, [navigation]);

  const gotoDetails = (id: number) => {  
    router.push(`/details/${id}`);
  };

  useEffect(() => {
    const fetchFavourites = async () => {
      try {

        const userId = await AsyncStorage.getItem("userId");
        const language = await AsyncStorage.getItem("language");

        const response = await fetch(globalURL + "/music_video", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ language: language, userId: userId }),
        });

        const data = await response.json();
        setItems(data.music_video || []);
      } catch (error) {
        console.error("Error fetching music video:", error); 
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
    <SafeAreaView style={[styles.safeArea]}>
    <View style={styles.tabHeader}>
          <Text style={{ color: color, fontSize: 16, fontWeight: "500" }}>
            Music Video
          </Text>
        </View>
    <StatusBar style="light" backgroundColor="#001726" />
      {/* <Text style={[styles.pageTitle, {marginTop:20}]}>Web Series</Text> */}
      {loading ? (
        <View style={[styles.loaderContainer]}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollableContainer}>
          <View style={styles.gridContainer}>
            {items.length === 0 ? (
              <Text style={styles.emptyText}>No items found.</Text>
            ) : (
              items.map((row: any, index: number) => (
                <TouchableOpacity 
                  style={styles.gridItem}
                  key={index}
                  onPress={() => gotoDetails(row?.id)}
                >
                  <View>
                    <Image
                      source={{ uri: imageURL + row.image }}
                      style={styles.image}
                      resizeMode="cover"
                    />
                    {/* <Text style={styles.boxText}>
                      {row?.product_name || "Unnamed Item"}
                    </Text> */}
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </ScrollView>
      )}
      <PageTabs></PageTabs>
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
  tabHeader:{
      height:55,
      width:'100%',
      flexDirection:'row',
      alignItems:'center',
      paddingHorizontal:15,
      gap:20,
      borderBottomColor:'rgba(255,255,255,0.1)',
      marginBottom:10,
      backgroundColor:'#001320ff',
    }
});
