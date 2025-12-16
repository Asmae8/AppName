import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function AppBar({ title, onLogout }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Button title="Déconnexion" onPress={onLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: "#6200ee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});