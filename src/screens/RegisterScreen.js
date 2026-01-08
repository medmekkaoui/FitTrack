import React, { useState } from "react";
import { View, TextInput, Text, Alert, Pressable } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { Screen, Card } from "../ui/components";
import { theme } from "../ui/theme";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    if (password.length < 6) {
      Alert.alert("Erreur", "Mot de passe minimum 6 caractères");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <Screen title="Créer un compte" subtitle="Rejoins FitTrack">
      <Card style={{ gap: 12 }}>
        <Text style={{ color: theme.colors.muted, fontWeight: "700" }}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="ex: email@mail.com"
          placeholderTextColor="rgba(255,255,255,0.4)"
          autoCapitalize="none"
          style={{
            color: theme.colors.text,
            backgroundColor: theme.colors.card2,
            borderColor: theme.colors.border,
            borderWidth: 1,
            borderRadius: theme.radius.md,
            paddingHorizontal: 12,
            paddingVertical: 12,
          }}
        />

        <Text style={{ color: theme.colors.muted, fontWeight: "700" }}>Mot de passe</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="******"
          placeholderTextColor="rgba(255,255,255,0.4)"
          secureTextEntry
          style={{
            color: theme.colors.text,
            backgroundColor: theme.colors.card2,
            borderColor: theme.colors.border,
            borderWidth: 1,
            borderRadius: theme.radius.md,
            paddingHorizontal: 12,
            paddingVertical: 12,
          }}
        />

        <Pressable
          onPress={register}
          style={{
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.md,
            paddingVertical: 12,
            alignItems: "center",
            marginTop: 6,
          }}
        >
          <Text style={{ color: "#000", fontWeight: "900", fontSize: 16 }}>
            S'inscrire
          </Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("Login")}
          style={{
            borderColor: theme.colors.border,
            borderWidth: 1,
            borderRadius: theme.radius.md,
            paddingVertical: 12,
            alignItems: "center",
            backgroundColor: theme.colors.card2,
          }}
        >
          <Text style={{ color: theme.colors.text, fontWeight: "800", fontSize: 16 }}>
            J'ai déjà un compte
          </Text>
        </Pressable>
      </Card>
    </Screen>
  );
}
