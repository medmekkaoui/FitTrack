import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import AddWorkoutScreen from "../screens/AddWorkoutScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { theme } from "../ui/theme";

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0C0C0D",
          height: 72,
          paddingBottom: 12,
          paddingTop: 10,
          borderTopColor: "rgba(255,255,255,0.15)",
        },
        tabBarActiveTintColor: theme.colors.move,
        tabBarInactiveTintColor: "rgba(255,255,255,0.6)",
        tabBarIcon: ({ focused, color }) => {
          let icon = "home-outline";
          if (route.name === "Accueil") icon = focused ? "home" : "home-outline";
          if (route.name === "Ajouter") icon = focused ? "add-circle" : "add-circle-outline";
          if (route.name === "Profil") icon = focused ? "person" : "person-outline";
          return <Ionicons name={icon} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Ajouter" component={AddWorkoutScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
