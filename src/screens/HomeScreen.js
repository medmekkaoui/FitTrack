import React, { useEffect, useMemo, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { Screen, Card, PrimaryButton } from "../ui/components";
import { theme } from "../ui/theme";
import ActivityRing from "../ui/ActivityRing";
import MiniBarChart from "../ui/MiniBarChart";

function isSameDay(a, b) {
  return a.toDateString() === b.toDateString();
}

function startOfWeekMonday(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay(); // 0..6 (dim..sam)
  const diff = day === 0 ? -6 : 1 - day; // ramener au lundi
  d.setDate(d.getDate() + diff);
  return d;
}

function randomTip() {
  const tips = [
    "Même 10 minutes comptent. La régularité > l’intensité.",
    "Hydrate-toi après ta séance 💧",
    "Échauffe-toi 3 minutes avant d’augmenter le rythme.",
    "Un petit effort chaque jour vaut mieux qu’un gros effort rare.",
    "Marche 5 minutes après le repas aide la récupération.",
  ];
  return tips[Math.floor(Math.random() * tips.length)];
}

export default function HomeScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([]);
  const [tip] = useState(() => randomTip());

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const q = query(
      collection(db, "workouts"),
      where("uid", "==", uid),
      orderBy("createdAt", "desc")
    );

    return onSnapshot(q, (snap) =>
      setWorkouts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, []);

  const today = new Date();

  const caloriesToday = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return isSameDay(dt, today) ? s + (w.calories || 0) : s;
  }, 0);

  const minutesToday = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return isSameDay(dt, today) ? s + (w.duration || 0) : s;
  }, 0);

  const stepsToday = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return isSameDay(dt, today) ? s + (w.steps || 0) : s;
  }, 0);

  const distanceToday = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return isSameDay(dt, today) ? s + (w.distanceKm || 0) : s;
  }, 0);

  // Objectif Move
  const goalCalories = 300;
  const ringProgress = Math.min(1, caloriesToday / goalCalories);

  const todayMessage =
    ringProgress >= 1
      ? "🎉 Objectif Move atteint ! Excellent travail."
      : `🔥 Plus que ${Math.max(0, goalCalories - caloriesToday)} kcal pour atteindre ton objectif.`;

  // Dernière séance (déjà trié desc)
  const lastWorkout = workouts.find((w) => w.createdAt);

  // Cette semaine
  const weekStart = startOfWeekMonday(today);
  const weekCount = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return dt >= weekStart ? s + 1 : s;
  }, 0);

  const weekMinutes = workouts.reduce((s, w) => {
    const dt = w.createdAt?.toDate ? w.createdAt.toDate() : null;
    if (!dt) return s;
    return dt >= weekStart ? s + (w.duration || 0) : s;
  }, 0);

  // mini graph simple (on garde ton placeholder pour éviter erreurs)
  const bars = useMemo(() => [1, 3, 2, 6, 4, 7, 5], []);

  return (
    <Screen title="Summary" subtitle="FitTrack">
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Activity Ring */}
        <Card>
          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: "900" }}>
            Activity Ring
          </Text>

          <View style={{ marginTop: 16 }}>
            <ActivityRing
              progress={ringProgress}
              label="Move"
              valueText={`${caloriesToday}/${goalCalories}`}
              unit="kcal"
            />
          </View>

          <Text style={{ color: theme.colors.muted, marginTop: 10 }}>
            Minutes aujourd’hui:{" "}
            <Text style={{ color: theme.colors.text, fontWeight: "900" }}>
              {minutesToday}
            </Text>
          </Text>
        </Card>

        {/* Aujourd'hui (message + bouton action) */}
        <Card style={{ marginTop: 12 }}>
          <Text style={{ color: theme.colors.text, fontWeight: "900", fontSize: 16 }}>
            Aujourd’hui
          </Text>
          <Text style={{ color: theme.colors.muted, marginTop: 8 }}>{todayMessage}</Text>

          <PrimaryButton
            title="➕ Ajouter une séance"
            onPress={() => navigation.navigate("Ajouter")}
            style={{ marginTop: 12 }}
          />
        </Card>

        {/* Steps + Distance */}
        <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
          <Card style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.muted }}>Step Count</Text>
            <Text style={{ color: theme.colors.steps, fontSize: 30, fontWeight: "900", marginTop: 6 }}>
              {stepsToday.toLocaleString("fr-FR")}
            </Text>
            <MiniBarChart data={bars} color={theme.colors.steps} />
          </Card>

          <Card style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.muted }}>Distance</Text>
            <Text style={{ color: theme.colors.distance, fontSize: 30, fontWeight: "900", marginTop: 6 }}>
              {Number(distanceToday || 0).toFixed(2).replace(".", ",")}{" "}
              <Text style={{ fontSize: 18, color: theme.colors.muted }}>km</Text>
            </Text>
            <MiniBarChart data={bars} color={theme.colors.distance} />
          </Card>
        </View>

        {/* Dernière séance */}
        <Card style={{ marginTop: 12 }}>
          <Text style={{ color: theme.colors.text, fontWeight: "900", fontSize: 16 }}>
            Dernière séance
          </Text>

          {lastWorkout ? (
            <Text style={{ color: theme.colors.muted, marginTop: 8 }}>
              {lastWorkout.type || "Séance"} • {lastWorkout.duration || 0} min • {lastWorkout.calories || 0} kcal
              {!!lastWorkout.steps && ` • ${lastWorkout.steps} pas`}
              {!!lastWorkout.distanceKm && ` • ${Number(lastWorkout.distanceKm).toFixed(2)} km`}
            </Text>
          ) : (
            <Text style={{ color: theme.colors.muted, marginTop: 8 }}>
              Aucune séance enregistrée. Ajoute ta première séance 👇
            </Text>
          )}
        </Card>

        {/* Cette semaine */}
        <Card style={{ marginTop: 12 }}>
          <Text style={{ color: theme.colors.text, fontWeight: "900", fontSize: 16 }}>
            Cette semaine
          </Text>
          <Text style={{ color: theme.colors.muted, marginTop: 8 }}>
            {weekCount} séance(s) • {weekMinutes} minutes
          </Text>
        </Card>

        {/* Conseil */}
        <Card style={{ marginTop: 12 }}>
          <Text style={{ color: theme.colors.text, fontWeight: "900", fontSize: 16 }}>
            Conseil du jour 💡
          </Text>
          <Text style={{ color: theme.colors.muted, marginTop: 8 }}>{tip}</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}
