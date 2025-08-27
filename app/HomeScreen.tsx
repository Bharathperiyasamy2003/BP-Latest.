import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.text}>Welcome to MY APP!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    // flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    marginTop:100,
    // backgroundColor:'#e2e9f1ff',
  },
  text: { 
    fontSize: 40, 
    fontWeight: "bold",
    fontFamily:'times new roman'
  },
  emoji: {
    fontSize: 100,
    marginBottom: 20
  }
});
