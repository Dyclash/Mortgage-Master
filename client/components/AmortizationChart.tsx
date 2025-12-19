import React from "react";
import { View, StyleSheet, Dimensions, Platform } from "react-native";
import Svg, { Path, Line, Text as SvgText, G, Rect } from "react-native-svg";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface AmortizationPoint {
  year: number;
  balance: number;
}

interface AmortizationChartProps {
  data: AmortizationPoint[];
  loanAmount: number;
}

export function AmortizationChart({ data, loanAmount }: AmortizationChartProps) {
  const { theme, isDark } = useTheme();
  const screenWidth = Dimensions.get("window").width;
  const chartWidth = Math.min(screenWidth - Spacing.md * 4, 500);
  const chartHeight = Platform.OS === "web" ? 300 : 220;
  const padding = { top: 20, right: 20, bottom: 40, left: 60 };

  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  if (data.length < 2 || loanAmount <= 0) {
    return (
      <View style={[styles.container, { height: chartHeight }]}>
        <ThemedText style={styles.noData}>Enter loan details to see amortization</ThemedText>
      </View>
    );
  }

  const maxYear = data[data.length - 1].year;
  const maxBalance = loanAmount;

  const xScale = (year: number) => padding.left + (year / maxYear) * innerWidth;
  const yScale = (balance: number) =>
    padding.top + ((maxBalance - balance) / maxBalance) * innerHeight;

  const pathData = data
    .map((point, index) => {
      const x = xScale(point.year);
      const y = yScale(point.balance);
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const areaPath =
    pathData +
    ` L ${xScale(maxYear)} ${yScale(0)} L ${xScale(0)} ${yScale(0)} Z`;

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toFixed(0)}`;
  };

  const yAxisTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => maxBalance * t);
  const xAxisTicks = [];
  const step = Math.ceil(maxYear / 6);
  for (let i = 0; i <= maxYear; i += step) {
    xAxisTicks.push(i);
  }
  if (xAxisTicks[xAxisTicks.length - 1] !== maxYear) {
    xAxisTicks.push(maxYear);
  }

  return (
    <View style={styles.container}>
      <Svg width={chartWidth} height={chartHeight}>
        <Rect
          x={padding.left}
          y={padding.top}
          width={innerWidth}
          height={innerHeight}
          fill={isDark ? theme.backgroundSecondary : "#f8fafc"}
        />

        {yAxisTicks.map((tick, index) => (
          <G key={`y-${index}`}>
            <Line
              x1={padding.left}
              y1={yScale(tick)}
              x2={padding.left + innerWidth}
              y2={yScale(tick)}
              stroke={theme.border}
              strokeWidth={1}
              strokeDasharray="4,4"
            />
            <SvgText
              x={padding.left - 8}
              y={yScale(tick) + 4}
              textAnchor="end"
              fontSize={11}
              fill={isDark ? theme.textSecondary : Colors.light.textSecondary}
            >
              {formatCurrency(tick)}
            </SvgText>
          </G>
        ))}

        {xAxisTicks.map((tick, index) => (
          <G key={`x-${index}`}>
            <Line
              x1={xScale(tick)}
              y1={padding.top}
              x2={xScale(tick)}
              y2={padding.top + innerHeight}
              stroke={theme.border}
              strokeWidth={1}
              strokeDasharray="4,4"
            />
            <SvgText
              x={xScale(tick)}
              y={chartHeight - 10}
              textAnchor="middle"
              fontSize={11}
              fill={isDark ? theme.textSecondary : Colors.light.textSecondary}
            >
              {tick}yr
            </SvgText>
          </G>
        ))}

        <Path
          d={areaPath}
          fill={isDark ? "rgba(59, 130, 246, 0.2)" : "rgba(37, 99, 235, 0.1)"}
        />

        <Path
          d={pathData}
          stroke={theme.primary}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  noData: {
    ...Typography.body,
    color: Colors.light.textSecondary,
  },
});
