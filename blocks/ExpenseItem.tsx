import { View, Text, StyleSheet } from "react-native";
import { Expense } from "@/hooks/useExpense";

export default function ExpenseItem({ item }: { item: Expense }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.type}>{item.type.toUpperCase()}</Text>
      </View>
      <Text
        style={[
          styles.amount,
          { color: item.type === "expense" ? "#ef4444" : "#22c55e" },
        ]}
      >
        ₹{item.amount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0f172a",
    borderRadius: 14,
    padding: 14,
    marginVertical: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  category: {
    color: "#f8fafc",
    fontSize: 16,
    fontWeight: "600",
  },
  type: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 2,
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
  },
});