import { useState } from "react";
import { View, StyleSheet } from "react-native";
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Rect,
  Circle,
} from "react-native-svg";

export function BannerFill({ contrast = false }: { contrast?: boolean }) {
  // Keep the SVG viewport in sync when Dynamic Type changes the card height.
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  return (
    <View
      onLayout={({ nativeEvent }) => setBounds(nativeEvent.layout)}
      pointerEvents="none"
      accessible={false}
      style={[
        StyleSheet.absoluteFill,
        { backgroundColor: contrast ? "black" : "#12384b" },
      ]}
    >
      {!contrast && bounds.height > 0 && bounds.width > 0 && (
        <Svg
          key={bounds.width + "/" + bounds.height}
          width={bounds.width}
          height={bounds.height}
        >
          <Defs>
            <LinearGradient id="banner" x1="0%" y1="30%" x2="100%" y2="65%">
              <Stop offset="0%" stopColor="#1a214e" />
              <Stop offset="62%" stopColor="#32388d" />
              <Stop offset="100%" stopColor="#236c9e" />
            </LinearGradient>
          </Defs>
          <Rect
            width={bounds.width}
            height={bounds.height}
            fill="url(#banner)"
          />
        </Svg>
      )}
    </View>
  );
}
export function Completion({ count, total }: { count: number; total: number }) {
  const circumference = 2 * Math.PI * 32;
  return (
    <Svg width={76} height={76} viewBox="0 0 76 76">
      <Circle
        cx="38"
        cy="38"
        r="32"
        stroke="#ffffff38"
        strokeWidth="7"
        fill="none"
      />
      {count > 0 && (
        <Circle
          cx="38"
          cy="38"
          r="32"
          stroke="#5be4be"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={[(count / total) * circumference, circumference]}
          transform="rotate(-90 38 38)"
          fill="none"
        />
      )}
    </Svg>
  );
}
