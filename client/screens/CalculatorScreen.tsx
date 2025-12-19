import React, { useState, useMemo } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { Colors, Spacing, BorderRadius, Typography, Shadows } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { DonutChart } from "@/components/DonutChart";
import { AmortizationChart } from "@/components/AmortizationChart";
import { FormInput } from "@/components/FormInput";
import { generatePdfHtml } from "@/lib/pdf-generator";

interface MortgageInputs {
  homePrice: string;
  downPayment: string;
  downPaymentPercent: string;
  loanTerm: string;
  interestRate: string;
  propertyTax: string;
  insurance: string;
  pmi: string;
}

interface PaymentBreakdown {
  principalInterest: number;
  propertyTax: number;
  insurance: number;
  pmi: number;
  total: number;
}

interface AmortizationPoint {
  year: number;
  balance: number;
}

export default function CalculatorScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [inputs, setInputs] = useState<MortgageInputs>({
    homePrice: "350000",
    downPayment: "70000",
    downPaymentPercent: "20",
    loanTerm: "30",
    interestRate: "6.5",
    propertyTax: "3600",
    insurance: "1200",
    pmi: "0",
  });

  const [isDownPaymentPercent, setIsDownPaymentPercent] = useState(false);

  const updateInput = (key: keyof MortgageInputs, value: string) => {
    const cleanValue = value.replace(/[^0-9.]/g, "");
    
    if (key === "downPayment" && !isDownPaymentPercent) {
      const homePrice = parseFloat(inputs.homePrice) || 0;
      const downPayment = parseFloat(cleanValue) || 0;
      const percent = homePrice > 0 ? ((downPayment / homePrice) * 100).toFixed(1) : "0";
      setInputs((prev) => ({
        ...prev,
        downPayment: cleanValue,
        downPaymentPercent: percent,
      }));
    } else if (key === "downPaymentPercent" && isDownPaymentPercent) {
      const homePrice = parseFloat(inputs.homePrice) || 0;
      const percent = parseFloat(cleanValue) || 0;
      const downPayment = ((percent / 100) * homePrice).toFixed(0);
      setInputs((prev) => ({
        ...prev,
        downPaymentPercent: cleanValue,
        downPayment: downPayment,
      }));
    } else if (key === "homePrice") {
      const homePrice = parseFloat(cleanValue) || 0;
      const percent = parseFloat(inputs.downPaymentPercent) || 0;
      const downPayment = ((percent / 100) * homePrice).toFixed(0);
      setInputs((prev) => ({
        ...prev,
        homePrice: cleanValue,
        downPayment: downPayment,
      }));
    } else {
      setInputs((prev) => ({ ...prev, [key]: cleanValue }));
    }
  };

  const calculations = useMemo(() => {
    const homePrice = parseFloat(inputs.homePrice) || 0;
    const downPayment = parseFloat(inputs.downPayment) || 0;
    const loanTerm = parseInt(inputs.loanTerm) || 30;
    const interestRate = parseFloat(inputs.interestRate) || 0;
    const propertyTax = parseFloat(inputs.propertyTax) || 0;
    const insurance = parseFloat(inputs.insurance) || 0;
    const pmiMonthly = parseFloat(inputs.pmi) || 0;

    const loanAmount = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    let monthlyPrincipalInterest = 0;
    if (monthlyRate > 0 && numPayments > 0) {
      monthlyPrincipalInterest =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
    } else if (numPayments > 0) {
      monthlyPrincipalInterest = loanAmount / numPayments;
    }

    const monthlyPropertyTax = propertyTax / 12;
    const monthlyInsurance = insurance / 12;

    const downPaymentPercent = homePrice > 0 ? (downPayment / homePrice) * 100 : 0;
    const actualPmi = downPaymentPercent < 20 ? pmiMonthly : 0;

    const totalMonthly =
      monthlyPrincipalInterest + monthlyPropertyTax + monthlyInsurance + actualPmi;

    const totalPayment = totalMonthly * numPayments;
    const totalInterest = monthlyPrincipalInterest * numPayments - loanAmount;

    const amortization: AmortizationPoint[] = [];
    let balance = loanAmount;
    for (let year = 0; year <= loanTerm; year++) {
      amortization.push({ year, balance: Math.max(0, balance) });
      for (let month = 0; month < 12; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = monthlyPrincipalInterest - interestPayment;
        balance -= principalPayment;
      }
    }

    const payoffDate = new Date();
    payoffDate.setFullYear(payoffDate.getFullYear() + loanTerm);

    return {
      loanAmount,
      monthlyPayment: totalMonthly,
      breakdown: {
        principalInterest: monthlyPrincipalInterest,
        propertyTax: monthlyPropertyTax,
        insurance: monthlyInsurance,
        pmi: actualPmi,
        total: totalMonthly,
      } as PaymentBreakdown,
      totalInterest,
      totalPayment,
      amortization,
      payoffDate,
    };
  }, [inputs]);

  const handleExportPdf = async () => {
    try {
      const html = generatePdfHtml(inputs, calculations);
      const { uri } = await Print.printToFileAsync({ html });
      
      if (Platform.OS === "web") {
        const pdfWindow = window.open(uri);
        if (pdfWindow) {
          pdfWindow.print();
        }
      } else {
        await Sharing.shareAsync(uri, {
          mimeType: "application/pdf",
          dialogTitle: "Mortgage Calculation Summary",
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to generate PDF. Please try again.");
    }
  };

  const handlePrint = async () => {
    try {
      const html = generatePdfHtml(inputs, calculations);
      await Print.printAsync({ html });
    } catch (error) {
      Alert.alert("Error", "Failed to print. Please try again.");
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCurrencyDecimal = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAwareScrollViewCompat
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        <View style={[styles.heroSection, { backgroundColor: theme.backgroundTertiary }]}>
          <View style={[styles.card, { backgroundColor: theme.backgroundRoot }]}>
            <ThemedText style={styles.sectionTitle}>Calculate Your Mortgage</ThemedText>

            <View style={styles.formGrid}>
              <FormInput
                label="Home Price"
                value={inputs.homePrice}
                onChangeText={(v) => updateInput("homePrice", v)}
                prefix="$"
                keyboardType="numeric"
              />

              <View style={styles.downPaymentRow}>
                <View style={styles.downPaymentInput}>
                  <FormInput
                    label="Down Payment"
                    value={isDownPaymentPercent ? inputs.downPaymentPercent : inputs.downPayment}
                    onChangeText={(v) =>
                      updateInput(isDownPaymentPercent ? "downPaymentPercent" : "downPayment", v)
                    }
                    prefix={isDownPaymentPercent ? undefined : "$"}
                    suffix={isDownPaymentPercent ? "%" : undefined}
                    keyboardType="numeric"
                  />
                </View>
                <Pressable
                  style={[styles.toggleButton, { backgroundColor: theme.primary }]}
                  onPress={() => setIsDownPaymentPercent(!isDownPaymentPercent)}
                >
                  <ThemedText style={styles.toggleText}>
                    {isDownPaymentPercent ? "$" : "%"}
                  </ThemedText>
                </Pressable>
              </View>

              <FormInput
                label="Loan Term (years)"
                value={inputs.loanTerm}
                onChangeText={(v) => updateInput("loanTerm", v)}
                suffix="years"
                keyboardType="numeric"
              />

              <FormInput
                label="Interest Rate"
                value={inputs.interestRate}
                onChangeText={(v) => updateInput("interestRate", v)}
                suffix="%"
                keyboardType="numeric"
              />

              <FormInput
                label="Property Tax (yearly)"
                value={inputs.propertyTax}
                onChangeText={(v) => updateInput("propertyTax", v)}
                prefix="$"
                suffix="/yr"
                keyboardType="numeric"
              />

              <FormInput
                label="Home Insurance (yearly)"
                value={inputs.insurance}
                onChangeText={(v) => updateInput("insurance", v)}
                prefix="$"
                suffix="/yr"
                keyboardType="numeric"
              />

              <FormInput
                label="PMI (monthly)"
                value={inputs.pmi}
                onChangeText={(v) => updateInput("pmi", v)}
                prefix="$"
                suffix="/mo"
                keyboardType="numeric"
                hint="Private Mortgage Insurance (if down payment < 20%)"
              />
            </View>
          </View>
        </View>

        <View style={styles.resultsSection}>
          <View style={[styles.card, styles.resultCard, { backgroundColor: theme.backgroundRoot }]}>
            <ThemedText style={styles.resultLabel}>Monthly Payment</ThemedText>
            <ThemedText style={[styles.monthlyPayment, { color: theme.primary }]}>
              {formatCurrencyDecimal(calculations.monthlyPayment)}
            </ThemedText>

            <View style={styles.metricsGrid}>
              <View style={styles.metricItem}>
                <ThemedText style={styles.metricLabel}>Loan Amount</ThemedText>
                <ThemedText style={styles.metricValue}>
                  {formatCurrency(calculations.loanAmount)}
                </ThemedText>
              </View>
              <View style={styles.metricItem}>
                <ThemedText style={styles.metricLabel}>Total Interest</ThemedText>
                <ThemedText style={styles.metricValue}>
                  {formatCurrency(calculations.totalInterest)}
                </ThemedText>
              </View>
              <View style={styles.metricItem}>
                <ThemedText style={styles.metricLabel}>Total Payment</ThemedText>
                <ThemedText style={styles.metricValue}>
                  {formatCurrency(calculations.totalPayment)}
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: theme.backgroundRoot }]}>
            <ThemedText style={styles.sectionTitle}>Payment Breakdown</ThemedText>
            <View style={styles.breakdownContainer}>
              <DonutChart
                data={[
                  {
                    label: "Principal & Interest",
                    value: calculations.breakdown.principalInterest,
                    color: Colors.light.chartPrimary,
                  },
                  {
                    label: "Property Tax",
                    value: calculations.breakdown.propertyTax,
                    color: Colors.light.chartSecondary,
                  },
                  {
                    label: "Insurance",
                    value: calculations.breakdown.insurance,
                    color: Colors.light.chartSuccess,
                  },
                  {
                    label: "PMI",
                    value: calculations.breakdown.pmi,
                    color: Colors.light.chartWarning,
                  },
                ]}
                total={calculations.breakdown.total}
                centerLabel={formatCurrencyDecimal(calculations.breakdown.total)}
              />
              <View style={styles.breakdownLegend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.light.chartPrimary }]} />
                  <View style={styles.legendText}>
                    <ThemedText style={styles.legendLabel}>Principal & Interest</ThemedText>
                    <ThemedText style={styles.legendValue}>
                      {formatCurrencyDecimal(calculations.breakdown.principalInterest)}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.light.chartSecondary }]} />
                  <View style={styles.legendText}>
                    <ThemedText style={styles.legendLabel}>Property Tax</ThemedText>
                    <ThemedText style={styles.legendValue}>
                      {formatCurrencyDecimal(calculations.breakdown.propertyTax)}
                    </ThemedText>
                  </View>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.light.chartSuccess }]} />
                  <View style={styles.legendText}>
                    <ThemedText style={styles.legendLabel}>Insurance</ThemedText>
                    <ThemedText style={styles.legendValue}>
                      {formatCurrencyDecimal(calculations.breakdown.insurance)}
                    </ThemedText>
                  </View>
                </View>
                {calculations.breakdown.pmi > 0 && (
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: Colors.light.chartWarning }]} />
                    <View style={styles.legendText}>
                      <ThemedText style={styles.legendLabel}>PMI</ThemedText>
                      <ThemedText style={styles.legendValue}>
                        {formatCurrencyDecimal(calculations.breakdown.pmi)}
                      </ThemedText>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </View>

          <View style={[styles.card, { backgroundColor: theme.backgroundRoot }]}>
            <ThemedText style={styles.sectionTitle}>Loan Balance Over Time</ThemedText>
            <AmortizationChart
              data={calculations.amortization}
              loanAmount={calculations.loanAmount}
            />
            <View style={styles.amortizationStats}>
              <View style={styles.statItem}>
                <ThemedText style={styles.statLabel}>Total Interest</ThemedText>
                <ThemedText style={[styles.statValue, { color: theme.primary }]}>
                  {formatCurrency(calculations.totalInterest)}
                </ThemedText>
              </View>
              <View style={styles.statItem}>
                <ThemedText style={styles.statLabel}>Payoff Date</ThemedText>
                <ThemedText style={[styles.statValue, { color: theme.primary }]}>
                  {calculations.payoffDate.toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <Pressable
              style={[styles.actionButton, { backgroundColor: theme.primary }]}
              onPress={handleExportPdf}
            >
              <Feather name="download" size={20} color="#fff" />
              <ThemedText style={styles.actionButtonText}>Download PDF</ThemedText>
            </Pressable>
            <Pressable
              style={[styles.actionButton, styles.secondaryButton, { borderColor: theme.primary }]}
              onPress={handlePrint}
            >
              <Feather name="printer" size={20} color={theme.primary} />
              <ThemedText style={[styles.actionButtonText, { color: theme.primary }]}>
                Print
              </ThemedText>
            </Pressable>
          </View>

          <View style={[styles.disclaimer, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText style={styles.disclaimerText}>
              These calculations are estimates only and may differ from actual loan terms.
              Consult with a mortgage professional for accurate quotes.
            </ThemedText>
          </View>
        </View>
      </KeyboardAwareScrollViewCompat>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroSection: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  card: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    ...Shadows.card,
  },
  resultCard: {
    alignItems: "center",
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.lg,
  },
  formGrid: {
    gap: Spacing.md,
  },
  downPaymentRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: Spacing.sm,
  },
  downPaymentInput: {
    flex: 1,
  },
  toggleButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 0,
  },
  toggleText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18,
  },
  resultsSection: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  resultLabel: {
    ...Typography.label,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  monthlyPayment: {
    ...Typography.monthlyPayment,
    marginBottom: Spacing.lg,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    gap: Spacing.md,
  },
  metricItem: {
    flex: 1,
    minWidth: 100,
    alignItems: "center",
  },
  metricLabel: {
    ...Typography.small,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  metricValue: {
    ...Typography.h4,
  },
  breakdownContainer: {
    flexDirection: Platform.OS === "web" ? "row" : "column",
    alignItems: "center",
    gap: Spacing.lg,
  },
  breakdownLegend: {
    gap: Spacing.sm,
    flex: 1,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  legendLabel: {
    ...Typography.body,
    flex: 1,
  },
  legendValue: {
    ...Typography.body,
    fontWeight: "600",
  },
  amortizationStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    ...Typography.small,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xs,
  },
  statValue: {
    ...Typography.h4,
  },
  actionButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
  },
  actionButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  disclaimer: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  disclaimerText: {
    ...Typography.small,
    color: Colors.light.textMuted,
    textAlign: "center",
  },
});
