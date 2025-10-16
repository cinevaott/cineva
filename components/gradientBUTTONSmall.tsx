import { Ionicons } from '@expo/vector-icons';
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";


export default function GradientButtonSmall({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
        <Text style={styles.text}>{title} <Ionicons name="arrow-forward" size={10} color="black" style={{color:"#cccccc"}} /></Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 5,
    overflow: "hidden",
    width:50,
    height:25,
    textAlign:"right",
  },
  gradient: {
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  text: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: 10,
    fontWeight: "bold",
  },
});
