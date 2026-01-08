import React from "react";
import { View, Text, Alert } from "react-native";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { Screen, Card, PrimaryButton, DangerButton, SecondaryButton } from "../ui/components";
import { theme } from "../ui/theme";

export default function WorkoutDetailScreen({ route, navigation }) {
  const { workout } = route.params;

  const remove = () => {
    Alert.alert("Confirmation", "Supprimer cette séance ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          await deleteDoc(doc(db, "workouts", workout.id));
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <Screen title="Détails" subtitle="Ta séance">
      <Card style={{ gap: 8 }}>
        <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: "900" }}>
          {workout.type}
        </Text>
        <Text style={{ color: theme.colors.muted }}>Durée: {workout.duration} min</Text>
        {!!workout.calories && <Text style={{ color: theme.colors.muted }}>Calories: {workout.calories}</Text>}
        {!!workout.notes && <Text style={{ color: theme.colors.muted }}>Notes: {workout.notes}</Text>}

        <View style={{ marginTop: 12, gap: 10 }}>
          <PrimaryButton title="Modifier" onPress={() => navigation.navigate("EditWorkout", { workout })} />
          <DangerButton title="Supprimer" onPress={remove} />
        </View>
      </Card>
    </Screen>
  );
}
