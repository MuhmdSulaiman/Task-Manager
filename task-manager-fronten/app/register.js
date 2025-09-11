import React, { useState } from "react";
import { View, TextInput, Button, Alert, Text, TouchableOpacity } from "react-native";
import API from "../api";
import { useRouter } from "expo-router";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await API.post("/auth/signup", { email, password });
      Alert.alert("Success", "Account created. Please login.");
      router.replace("/login");
    } catch (err) {
      Alert.alert("Registration Failed", err.response?.data?.message || err.message);
    }
  };

  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, marginBottom: 20, textAlign: "center" }}>Register</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5 }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5 }}
      />
      <Button title="Register" onPress={handleRegister} />

      <TouchableOpacity onPress={() => router.replace("/login")} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center", color: "blue" }}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}
