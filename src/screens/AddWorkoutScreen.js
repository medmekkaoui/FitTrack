import React, { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { Screen, Card, Input, PrimaryButton } from "../ui/components";

export default function AddWorkoutScreen({ navigation }) {
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");
  const [steps, setSteps] = useState("");
  const [distanceKm, setDistanceKm] = useState("");
  const [notes, setNotes] = useState("");

  const saveWorkout = async () => {
    if (!type || !duration) {
      Alert.alert("Info", "Remplis au moins le type et la durée.");
      return;
    }

    const uid = auth.currentUser?.uid;
    if (!uid) {
      Alert.alert("Erreur", "Utilisateur non connecté.");
      return;
    }

    try {
      await addDoc(collection(db, "workouts"), {
        uid,
        type: type.trim(),
        duration: Number(duration),
        calories: calories ? Number(calories) : 0,
        steps: steps ? Number(steps) : 0,
        distanceKm: distanceKm ? Number(distanceKm) : 0,
        notes: notes.trim(),
        createdAt: serverTimestamp(),
      });

      Alert.alert("OK", "Séance enregistrée ✅");
      navigation.navigate("Accueil");
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <Screen title="Ajouter" subtitle="Nouvelle séance">
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <Card style={{ gap: 12 }}>
          <Input label="Type" value={type} onChangeText={setType} placeholder="Ex: marche" />
          <Input label="Durée (min)" value={duration} onChangeText={setDuration} placeholder="Ex: 25" keyboardType="numeric" />
          <Input label="Calories (optionnel)" value={calories} onChangeText={setCalories} placeholder="Ex: 250" keyboardType="numeric" />
          <Input label="Pas (optionnel)" value={steps} onChangeText={setSteps} placeholder="Ex: 2462" keyboardType="numeric" />
          <Input label="Distance (km) (optionnel)" value={distanceKm} onChangeText={setDistanceKm} placeholder="Ex: 1.78" keyboardType="numeric" />
          <Input label="Notes (optionnel)" value={notes} onChangeText={setNotes} placeholder="Ex: séance facile" />

          <View style={{ marginTop: 6 }}>
            <PrimaryButton title="Enregistrer" onPress={saveWorkout} />
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
