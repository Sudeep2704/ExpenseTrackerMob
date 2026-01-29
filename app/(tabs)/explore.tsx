import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useExpenses } from "@/hooks/useExpense";
import CategoryPicker from "@/blocks/CategoryPicker";
import { Category } from "@/constants/categories";

export default function AddExpense() {
  const { expenses, addExpense, deleteExpense } = useExpenses();

  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState<Category | null>(null);

  const save = async () => {
    if (!amount || !category) return;

    await addExpense({
      id: Date.now().toString(),
      amount: Number(amount),
      category: category.name,
      type,
      date: new Date().toISOString(),
    });

    setAmount("");
    setCategory(null);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>New Transaction</Text>

      {/* Amount */}
      <TextInput
        placeholder="Amount"
        placeholderTextColor="#64748b"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      {/* Category */}
      <CategoryPicker selected={category} onSelect={setCategory} />

      {/* Type Switch */}
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeBtn, type === "expense" && styles.expense]}
          onPress={() => setType("expense")}
        >
          <Text style={styles.text}>Expense</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeBtn, type === "income" && styles.income]}
          onPress={() => setType("income")}
        >
          <Text style={styles.text}>Income</Text>
        </TouchableOpacity>
      </View>

      {/* Save */}
      <TouchableOpacity style={styles.save} onPress={save}>
        <Text style={styles.saveText}>Add Transaction</Text>
      </TouchableOpacity>

      {/* Transactions List */}
      <Text style={styles.subHeader}>All Transactions</Text>

      {expenses.length === 0 ? (
        <Text style={styles.empty}>No transactions yet</Text>
      ) : (
        <FlatList
          data={[...expenses].reverse()}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.typeLabel}>{item.type}</Text>
              </View>

              <View style={styles.right}>
                <Text
                  style={[
                    styles.amountText,
                    { color: item.type === "expense" ? "#ef4444" : "#22c55e" },
                  ]}
                >
                  ₹{item.amount}
                </Text>

                <TouchableOpacity
                  onPress={() => deleteExpense(item.id)}
                >
                  <Ionicons name="trash" size={20} color="#94a3b8" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  header: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
  },
  subHeader: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 24,
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 20,
  },
  typeBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: "#1e293b",
  },
  expense: { backgroundColor: "#ef4444" },
  income: { backgroundColor: "#22c55e" },
  text: { color: "#fff", fontWeight: "600" },
  save: {
    backgroundColor: "#6366f1",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  empty: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 20,
  },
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
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  typeLabel: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 2,
  },
  right: {
    alignItems: "flex-end",
    gap: 6,
  },
  amountText: {
    fontSize: 16,
    fontWeight: "700",
  },
});