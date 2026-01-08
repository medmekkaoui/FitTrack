import React, { useEffect, useState } from "react";
import { Alert, ScrollView, View, Text } from "react-native";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { Screen, Card, Input, PrimaryButton, SecondaryButton, Loading } from "../ui/components";
import { theme } from "../ui/theme";
import { seedDatabase } from "../services/seed";


export default function ProfileScreen() {
  const uid = auth.currentUser?.uid;

  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (!uid) return;
        const snap = await getDoc(doc(db, "users", uid));
        if (snap.exists()) {
          const u = snap.data();
          setName(u.name || "");
          setGoal(u.goal || "");
          setAge(u.age ? String(u.age) : "");
          setWeight(u.weight ? String(u.weight) : "");
        }
      } catch (e) {
        Alert.alert("Erreur", e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [uid]);

  const save = async () => {
    try {
      if (!uid) return;
      await setDoc(
        doc(db, "users", uid),
        {
          name: name.trim(),
          goal: goal.trim(),
          age: age ? Number(age) : null,
          weight: weight ? Number(weight) : null,
          email: auth.currentUser?.email || null,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      Alert.alert("OK", "Profil enregistré ✅");
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  if (loading) return <Loading />;

  return (
    <Screen title="Profil" subtitle={auth.currentUser?.email}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <Card style={{ gap: 12 }}>
          <Input label="Nom" value={name} onChangeText={setName} placeholder="Ton nom" />
          <Input label="Objectif" value={goal} onChangeText={setGoal} placeholder="Ex: Perdre du poids" />
          <Input label="Âge" value={age} onChangeText={setAge} placeholder="Ex: 22" keyboardType="numeric" />
          <Input label="Poids (kg)" value={weight} onChangeText={setWeight} placeholder="Ex: 70" keyboardType="numeric" />

          <View style={{ marginTop: 6, gap: 10 }}>
            <PrimaryButton title="Enregistrer" onPress={save} />
            <SecondaryButton
    title="Remplir la base (données auto)"
    onPress={async () => {
      try {
        await seedDatabase({ workoutsCount: 25 });
        Alert.alert("OK", "Base remplie automatiquement ✅");
      } catch (e) {
        Alert.alert("Erreur", e.message);
      }
    }}
  />
            <SecondaryButton title="Déconnexion" onPress={() => signOut(auth)} />
          </View>

          <Text style={{ color: theme.colors.muted, marginTop: 8 }}>
            Astuce: remplis ton objectif pour personnaliser ton dashboard.
          </Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}
