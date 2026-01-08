import React from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "./theme";

/** Screen */
export function Screen({ title, subtitle, children }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 10 }}>
        {!!title && (
          <Text style={{ color: theme.colors.text, fontSize: 26, fontWeight: "900" }}>
            {title}
          </Text>
        )}

        {!!subtitle && (
          <Text style={{ color: theme.colors.muted, marginTop: 4, marginBottom: 6 }}>
            {subtitle}
          </Text>
        )}

        <View style={{ flex: 1 }}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

/** Card */
export function Card({ children, style }) {
  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.lg,
          padding: 14,
          borderWidth: 1,
          borderColor: theme.colors.border,
          ...theme.shadow,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Input */
export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  secureTextEntry,
}) {
  return (
    <View style={{ gap: 8 }}>
      {!!label && <Text style={{ color: theme.colors.muted, fontWeight: "700" }}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(255,255,255,0.4)"
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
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
    </View>
  );
}

/** Buttons */
export function PrimaryButton({ title, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          backgroundColor: theme.colors.primary,
          borderRadius: theme.radius.md,
          paddingVertical: 12,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Text style={{ color: "#000", fontWeight: "900", fontSize: 16 }}>
        {title}
      </Text>
    </Pressable>
  );
}

export function SecondaryButton({ title, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          backgroundColor: theme.colors.card2,
          borderColor: theme.colors.border,
          borderWidth: 1,
          borderRadius: theme.radius.md,
          paddingVertical: 12,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Text style={{ color: theme.colors.text, fontWeight: "800", fontSize: 16 }}>
        {title}
      </Text>
    </Pressable>
  );
}

export function DangerButton({ title, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          backgroundColor: theme.colors.danger,
          borderRadius: theme.radius.md,
          paddingVertical: 12,
          alignItems: "center",
        },
        style,
      ]}
    >
      <Text style={{ color: "#000", fontWeight: "900", fontSize: 16 }}>
        {title}
      </Text>
    </Pressable>
  );
}


/** Loading */
export function Loading({ text = "Chargement..." }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator />
      <Text style={{ color: theme.colors.muted, marginTop: 10 }}>{text}</Text>
    </View>
  );
}
