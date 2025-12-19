import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#1f2937",
    textSecondary: "#6b7280",
    textMuted: "#9ca3af",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6b7280",
    tabIconSelected: "#2563eb",
    link: "#2563eb",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#f9fafb",
    backgroundSecondary: "#eff6ff",
    backgroundTertiary: "#dbeafe",
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
    success: "#10b981",
    warning: "#f59e0b",
    border: "#e5e7eb",
    cardShadow: "rgba(0, 0, 0, 0.08)",
    chartPrimary: "#2563eb",
    chartSecondary: "#3b82f6",
    chartSuccess: "#10b981",
    chartWarning: "#f59e0b",
  },
  dark: {
    text: "#f9fafb",
    textSecondary: "#d1d5db",
    textMuted: "#9ca3af",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9ca3af",
    tabIconSelected: "#3b82f6",
    link: "#3b82f6",
    backgroundRoot: "#111827",
    backgroundDefault: "#1f2937",
    backgroundSecondary: "#1e3a5f",
    backgroundTertiary: "#1e3a8a",
    primary: "#3b82f6",
    primaryHover: "#2563eb",
    success: "#10b981",
    warning: "#f59e0b",
    border: "#374151",
    cardShadow: "rgba(0, 0, 0, 0.3)",
    chartPrimary: "#3b82f6",
    chartSecondary: "#60a5fa",
    chartSuccess: "#34d399",
    chartWarning: "#fbbf24",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  inputHeight: 48,
  buttonHeight: 48,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 24,
    fontWeight: "600" as const,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  label: {
    fontSize: 14,
    fontWeight: "500" as const,
  },
  small: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
  monthlyPayment: {
    fontSize: 48,
    fontWeight: "700" as const,
  },
};

export const Shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHover: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const ChartColors = {
  principalInterest: "#2563eb",
  propertyTax: "#3b82f6",
  insurance: "#10b981",
  pmi: "#f59e0b",
};
