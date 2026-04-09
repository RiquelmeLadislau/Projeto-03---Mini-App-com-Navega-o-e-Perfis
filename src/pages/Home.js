import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Home({ route, navigation }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>☕ Bem-vindo, {user}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>☕ Espresso</Text>
        <Text style={styles.price}>R$ 6,00</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🥛 Cappuccino</Text>
        <Text style={styles.price}>R$ 10,00</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Perfil")}
      >
        <Text style={styles.buttonText}>Ver Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
  },
  title: {
    color: "#E2E8F0",
    fontSize: 22,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: "#38BDF8",
  },
  cardTitle: {
    color: "#E2E8F0",
    fontSize: 18,
  },
  price: {
    color: "#94A3B8",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#22D3EE",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    textAlign: "center",
    color: "#0F172A",
    fontWeight: "bold",
  },
});