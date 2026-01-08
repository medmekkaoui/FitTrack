import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function EditWorkoutScreen({ route, navigation }) {
  const { workout } = route.params;

  const [type, setType] = useState(workout.type || "");
  const [duration, setDuration] = useState(String(workout.duration ?? ""));
  const [calories, setCalories] = useState(String(workout.calories ?? ""));
  const [notes, setNotes] = useState(workout.notes || "");

  const save = async () => {
    if (!type || !duration) {
      Alert.alert("Info", "Remplis au moins le type et la durée.");
      return;
    }

    try {
      await updateDoc(doc(db, "workouts", workout.id), {
        type: type.trim(),
        duration: Number(duration),
        calories: calories ? Number(calories) : 0,
        notes: notes.trim(),
      });

      Alert.alert("OK", "Séance modifiée ✅");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Erreur", e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Modifier la séance</Text>

      <TextInput
        placeholder="Type"
        value={type}
        onChangeText={setType}
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Durée (min)"
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Calories"
        value={calories}
        onChangeText={setCalories}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <Button title="Enregistrer" onPress={save} />
    </View>
  );
}
