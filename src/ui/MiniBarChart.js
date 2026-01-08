import React from "react";
import Svg, { Rect } from "react-native-svg";
import { theme } from "./theme";

export default function MiniBarChart({
  data = [],
  width = 140,
  height = 46,
  color = theme.colors.steps,
}) {
  const max = Math.max(...data, 1);
  const barWidth = knownWidth(data.length, width);

  function knownWidth(count, total) {
    return Math.floor(total / (count * 1.7));
  }

  return (
    <Svg width={width} height={height}>
      {data.map((v, i) => {
        const h = Math.max(2, (v / max) * height);
        return (
          <Rect
            key={i}
            x={i * (barWidth + barWidth * 0.6)}
            y={height - h}
            width={barWidth}
            height={h}
            rx={6}
            fill={color}
          />
        );
      })}
    </Svg>
  );
}
