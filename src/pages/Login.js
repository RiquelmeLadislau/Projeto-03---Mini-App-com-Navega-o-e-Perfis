import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Login({ navigation }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (user === "cafe" && password === "123") {
      navigation.navigate("Tabs", { user });
    } else {
      alert("Acesso negado ☕");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Usuário"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        onChangeText={setUser}
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    padding: 25,
  },
  title: {
    color: "#38BDF8",
    fontSize: 28,
    textAlign: "center",
    marginBottom: 40,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#E2E8F0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#334155",
  },
  button: {
    backgroundColor: "#38BDF8",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#38BDF8",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  buttonText: {
    color: "#0F172A",
    fontWeight: "bold",
  },
});