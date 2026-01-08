import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import WorkoutDetailScreen from "../screens/WorkoutDetailScreen";
import EditWorkoutScreen from "../screens/EditWorkoutScreen";
import TabsNavigator from "./TabsNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return unsub;
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: "FitTrack" }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Créer un compte" }} />
          </>
        ) : (
          <>
            {/* Tabs en bas */}
            <Stack.Screen name="Tabs" component={TabsNavigator} options={{ headerShown: false }} />

            {/* Ecrans “au-dessus” des tabs */}
            <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} options={{ title: "Détails séance" }} />
            <Stack.Screen name="EditWorkout" component={EditWorkoutScreen} options={{ title: "Modifier" }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
