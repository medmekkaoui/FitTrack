import { addDoc, collection, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

// génère une date "i jours avant" à une heure fixe
function dateDaysAgo(i) {
  const d = new Date();
  d.setDate(d.getDate() - i);
  d.setHours(9 + (i % 8), 0, 0, 0);
  return d;
}

export async function seedDatabase({ workoutsCount = 20 } = {}) {
  const uid = auth.currentUser?.uid;
  const email = auth.currentUser?.email;

  if (!uid) throw new Error("Utilisateur non connecté");

  // 1) créer/mettre à jour le profil
  await setDoc(
    doc(db, "users", uid),
    {
      name: "Utilisateur FitTrack",
      goal: "Bouger chaque jour",
      age: 22,
      weight: 70,
      email: email || null,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // 2) créer des workouts
  const types = ["marche", "running", "vélo", "muscu", "fitness"];
  for (let i = 0; i < workoutsCount; i++) {
    const type = types[Math.floor(Math.random() * types.length)];

    const duration = 15 + Math.floor(Math.random() * 55); // 15-70
    const calories = 80 + Math.floor(Math.random() * 500); // 80-580
    const steps = type === "vélo" || type === "muscu" ? 0 : 1000 + Math.floor(Math.random() * 7000);
    const distanceKm = type === "muscu" ? 0 : Number((0.6 + Math.random() * 7).toFixed(2));

    await addDoc(collection(db, "workouts"), {
      uid,
      type,
      duration,
      calories,
      steps,
      distanceKm,
      notes: "Donnée automatique",
      createdAt: dateDaysAgo(i), // Firestore accepte Date
    });
  }
}
