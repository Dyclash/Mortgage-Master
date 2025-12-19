import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import Svg, { Path, Circle, G, Text as SvgText } from "react-native-svg";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface ChartSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: ChartSegment[];
  total: number;
  centerLabel: string;
  size?: number;
}

export function DonutChart({ data, total, centerLabel, size = 200 }: DonutChartProps) {
  const { theme } = useTheme();
  const strokeWidth = 32;
  const radius = (size - strokeWidth) / 2;
  const centerX = size / 2;
  const centerY = size / 2;
  const circumference = 2 * Math.PI * radius;

  const filteredData = data.filter((segment) => segment.value > 0);

  if (filteredData.length === 0 || total === 0) {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <Svg width={size} height={size}>
          <Circle
            cx={centerX}
            cy={centerY}
            r={radius}
            stroke={theme.border}
            strokeWidth={strokeWidth}
            fill="none"
          />
        </Svg>
        <View style={styles.centerLabel}>
          <ThemedText style={styles.centerLabelText}>{centerLabel}</ThemedText>
        </View>
      </View>
    );
  }

  let currentAngle = -90;

  const segments = filteredData.map((segment, index) => {
    const percentage = segment.value / total;
    const angle = percentage * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const gapAngle = 2;
    const adjustedStartAngle = startAngle + gapAngle / 2;
    const adjustedEndAngle = endAngle - gapAngle / 2;

    const startRad = (adjustedStartAngle * Math.PI) / 180;
    const endRad = (adjustedEndAngle * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);

    const largeArcFlag = angle > 180 ? 1 : 0;

    const path = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;

    return (
      <Path
        key={index}
        d={path}
        stroke={segment.color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
    );
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <G>{segments}</G>
      </Svg>
      <View style={styles.centerLabel}>
        <ThemedText style={[styles.centerLabelSubtext, { color: theme.textSecondary }]}>
          Monthly
        </ThemedText>
        <ThemedText style={[styles.centerLabelText, { color: theme.primary }]}>
          {centerLabel}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  centerLabel: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  centerLabelSubtext: {
    ...Typography.small,
    marginBottom: 2,
  },
  centerLabelText: {
    fontSize: 20,
    fontWeight: "700",
  },
});
