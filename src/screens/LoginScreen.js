import React, { useState } from "react";
import { View, TextInput, Text, Alert, Pressable } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { Screen, Card } from "../ui/components";
import { theme } from "../ui/theme";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      Alert.alert("Erreur", "Email ou mot de passe incorrect");
    }
  };

  return (
    <Screen title="FitTrack" subtitle="Connecte-toi pour continuer">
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
          onPress={login}
          style={{
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.md,
            paddingVertical: 12,
            alignItems: "center",
            marginTop: 6,
          }}
        >
          <Text style={{ color: "#000", fontWeight: "900", fontSize: 16 }}>
            Se connecter
          </Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("Register")}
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
            Créer un compte
          </Text>
        </Pressable>
      </Card>
    </Screen>
  );
}
