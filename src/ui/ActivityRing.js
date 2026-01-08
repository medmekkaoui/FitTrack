import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { theme } from "./theme";

export default function ActivityRing({
  size = 140,
  strokeWidth = 18,
  progress = 0.4,
  label = "Move",
  valueText = "120/300",
  unit = "kcal",
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2C2C2E"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.colors.move}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      <View>
        <Text style={{ color: theme.colors.muted }}>{label}</Text>
        <Text style={{ color: theme.colors.move, fontSize: 34, fontWeight: "900" }}>
          {valueText}
          <Text style={{ color: theme.colors.muted, fontSize: 18 }}> {unit}</Text>
        </Text>
      </View>
    </View>
  );
}
