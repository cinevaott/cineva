import { Ionicons } from "@expo/vector-icons";
import { Stack, router } from "expo-router";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FormScreen() {


  const color = "rgba(255,255,255,0.3)";
  /* const [mainCategory, setMainCategory] = useState("");
  const [category, setCategory] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [language, setLanguage] = useState("");
  const [image, setImage] = useState(null);
  const [trailer, setTrailer] = useState("");
  const [video, setVideo] = useState("");
  const [description, setDescription] = useState("");
  const [gallery, setGallery] = useState([{ image: null, fullName: "", role: "" }]);

  const color = "rgba(255,255,255,0.3)";

  // pick single image
  const pickImage = async (setFunc:any) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "image",
      quality: 1,
    });

    if (!result.canceled) {
      setFunc(result.assets[0].uri);
    }
  };

  // pick image for gallery
  const pickGalleryImage = async (index: any) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "image",
      quality: 1,
    });

    if (!result.canceled) {
      const newGallery = [...gallery];
      newGallery[index].image = result.assets[0].uri;
      setGallery(newGallery);
    }
  };

  const addRow = () => {
    setGallery([...gallery, { image: null, fullName: "", role: "" }]);
  };

  const removeRow = (index:any) => {
    const newGallery = [...gallery];
    newGallery.splice(index, 1);
    setGallery(newGallery);
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("main_category", mainCategory);
      formData.append("category", category);
      formData.append("product_name", productName);
      formData.append("price", price);
      formData.append("language", language);
      formData.append("trailer", trailer);
      formData.append("video", video);
      formData.append("description", description);

      if (image) {
        formData.append("image", {
          uri: image,
          name: "main.jpg",
          type: "image/jpeg",
        });
      }

      gallery.forEach((item, i) => {
        if (item.image) {
          formData.append(`gallery_images[${i}]`, {
            uri: item.image,
            name: `gallery_${i}.jpg`,
            type: "image/jpeg",
          });
        }
        formData.append(`cast_crew[${i}][full_name]`, item.fullName);
        formData.append(`cast_crew[${i}][role]`, item.role);
      });

      // 👉 Replace with your actual API URL
      const response = await axios.post("https://your-api-url.com/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Data uploaded successfully!");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Upload failed. Check console for details.");
    }
  }; */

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
            Upload Shorts
          </Text>
        </View>




    <StatusBar barStyle="light-content" backgroundColor="#001726" />
    <ScrollView style={{ padding: 20 }}>
      {/* <Text>Main Category</Text>
      <RNPickerSelect
        onValueChange={(value) => setMainCategory(value)}
        items={[
          { label: "Movies", value: "movies" },
          { label: "Web Series", value: "web_series" },
        ]}
      />

      <Text>Category</Text>
      <RNPickerSelect
        onValueChange={(value) => setCategory(value)}
        items={[
          { label: "Horror", value: "horror" },
          { label: "Drama", value: "drama" },
          { label: "Comedy", value: "comedy" },
        ]}
      />

      <Text>Product Name</Text>
      <TextInput
        value={productName}
        onChangeText={setProductName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Price</Text>
      <TextInput
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={[styles.textbox, { borderWidth: 1, marginBottom: 10, padding: 8 }]}
      />

      <Text>Language</Text>
      <RNPickerSelect
        onValueChange={(value) => setLanguage(value)}
        items={[
          { label: "English", value: "english" },
          { label: "Bengali", value: "bengali" },
          { label: "Hindi", value: "hindi" },
        ]}
      />

      <Text>Image</Text>
      <Button title="Pick Image" onPress={() => pickImage(setImage)} />
      {image && <Image source={{ uri: image }} style={{ width: 100, height: 100, marginVertical: 10 }} />}

      <Text style={{ fontWeight: "bold", marginTop: 20 }}>Cast & Crew</Text>
      {gallery.map((item, index) => (
        <View key={index} style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}>
          <Button title="Pick Image" onPress={() => pickGalleryImage(index)} />
          {item.image && <Image source={{ uri: item.image }} style={{ width: 80, height: 80, marginVertical: 5 }} />}
          <TextInput
            placeholder="Full Name"
            value={item.fullName}
            onChangeText={(text) => {
              const newGallery = [...gallery];
              newGallery[index].fullName = text;
              setGallery(newGallery);
            }}
            style={{ borderWidth: 1, marginBottom: 5, padding: 8 }}
          />
          <TextInput
            placeholder="Role"
            value={item.role}
            onChangeText={(text) => {
              const newGallery = [...gallery];
              newGallery[index].role = text;
              setGallery(newGallery);
            }}
            style={{ borderWidth: 1, marginBottom: 5, padding: 8 }}
          />
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <TouchableOpacity onPress={addRow}>
              <Text style={{ color: "green" }}>+ Add</Text>
            </TouchableOpacity>
            {gallery.length > 1 && (
              <TouchableOpacity onPress={() => removeRow(index)}>
                <Text style={{ color: "red" }}>Remove</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      <Text>Trailer</Text>
      <TextInput
        value={trailer}
        onChangeText={setTrailer}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Video</Text>
      <TextInput
        value={video}
        onChangeText={setVideo}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8, textAlignVertical: "top" }}
      />

      <Button title="Submit" onPress={handleSubmit} /> */}

      <Text style={{alignSelf:"center", color:"rgba(255,255,255,0.5)", marginTop:"30%"}}>COMING SOON</Text>
    </ScrollView>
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
  textbox:{
    width:"100%",
    height:40,
    backgroundColor:"rgba(255,255,255,0.03)",
    color:"#ffffff",
    paddingHorizontal:15, 
    borderRadius:5,
    marginBottom:10,
  },
  textLabel:{
    color:"rgba(255,255,255,0.3)",
    fontSize:10,
    marginBottom:3,
  }
});
