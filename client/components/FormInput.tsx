import React from "react";
import { View, TextInput, StyleSheet, KeyboardTypeOptions } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  prefix?: string;
  suffix?: string;
  keyboardType?: KeyboardTypeOptions;
  hint?: string;
}

export function FormInput({
  label,
  value,
  onChangeText,
  prefix,
  suffix,
  keyboardType = "default",
  hint,
}: FormInputProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: theme.backgroundRoot, borderColor: theme.border },
        ]}
      >
        {prefix && (
          <ThemedText style={[styles.affix, { color: theme.textSecondary }]}>
            {prefix}
          </ThemedText>
        )}
        <TextInput
          style={[styles.input, { color: theme.text }]}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          placeholderTextColor={theme.textMuted}
        />
        {suffix && (
          <ThemedText style={[styles.affix, { color: theme.textSecondary }]}>
            {suffix}
          </ThemedText>
        )}
      </View>
      {hint && (
        <ThemedText style={[styles.hint, { color: theme.textMuted }]}>
          {hint}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    ...Typography.label,
    marginBottom: Spacing.xs,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  affix: {
    fontSize: 16,
  },
  hint: {
    ...Typography.small,
    marginTop: Spacing.xs,
  },
});
