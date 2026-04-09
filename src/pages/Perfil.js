import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function Perfil({ route, navigation }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://i.pinimg.com/736x/c4/03/c6/c403c6bca2c4927347d1747ac0147e0e.jpg" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>{user}</Text>
      <Text style={styles.info}>Cliente Premium ☕</Text>
      <Text style={styles.info}>Email: {user}@coffee.com</Text>

      <TouchableOpacity
        style={styles.logout}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#38BDF8",
  },
  name: {
    color: "#E2E8F0",
    fontSize: 22,
    fontWeight: "bold",
  },
  info: {
    color: "#94A3B8",
    marginTop: 5,
  },
  logout: {
    marginTop: 20,
    backgroundColor: "#38BDF8",
    padding: 12,
    borderRadius: 10,
  },
  logoutText: {
    color: "#0F172A",
    fontWeight: "bold",
  },
});