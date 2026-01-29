import { View, Text, FlatList, StyleSheet } from "react-native";
import { useExpenses } from "@/hooks/useExpense";
import ExpenseItem from "@/blocks/ExpenseItem";
import ExpenseChart from "@/blocks/ExpenseChart";
import { COLORS } from "@/constants/color";

export default function Dashboard() {
  const { expenses } = useExpenses();

  const income = expenses
    .filter(e => e.type === "income")
    .reduce((s, e) => s + Number(e.amount), 0);

  const expense = expenses
    .filter(e => e.type === "expense")
    .reduce((s, e) => s + Number(e.amount), 0);

  const savings = income - expense;

  // Chart aggregation
  const categoryMap: Record<string, number> = {};
  expenses
    .filter(e => e.type === "expense")
    .forEach(e => {
      categoryMap[e.category] =
        (categoryMap[e.category] || 0) + Number(e.amount);
    });

  const chartData = Object.entries(categoryMap)
    .filter(([_, value]) => value > 0)
    .map(([key, value], index) => ({
      name: key,
      population: value,
      color: COLORS[index % COLORS.length],
      legendFontColor: "#cbd5f5",
      legendFontSize: 12,
    }));

  return (
    <FlatList
      data={[...expenses].reverse()}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ExpenseItem item={item} />}
      ListHeaderComponent={
        <>
          <Text style={styles.header}>Overview</Text>

          {/* Summary Cards */}
          <View style={styles.summaryRow}>
            <View style={styles.card}>
              <Text style={styles.label}>Income</Text>
              <Text style={styles.income}>₹{income}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.label}>Expense</Text>
              <Text style={styles.expense}>₹{expense}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.label}>Savings</Text>
              <Text style={styles.savings}>₹{savings}</Text>
            </View>
          </View>

          {/* Chart */}
          <View style={styles.chartCard}>
            <Text style={styles.sectionTitle}>Spending Analysis</Text>
            {chartData.length === 0 ? (
              <Text style={styles.empty}>No expense data yet</Text>
            ) : (
              <ExpenseChart data={chartData} />
            )}
          </View>

          <Text style={styles.sectionTitle}>Recent Transactions</Text>
        </>
      }
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#020617",
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: "#0f172a",
    borderRadius: 18,
    padding: 14,
  },
  label: {
    color: "#94a3b8",
    fontSize: 13,
  },
  income: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 6,
  },
  expense: {
    color: "#ef4444",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 6,
  },
  savings: {
    color: "#6366f1",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 6,
  },
  chartCard: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 10,
    marginBottom: 24,
  },
  sectionTitle: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  empty: {
    color: "#64748b",
    textAlign: "center",
    marginVertical: 20,
  },
});