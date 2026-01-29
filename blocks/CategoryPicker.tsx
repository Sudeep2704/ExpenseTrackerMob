import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { CATEGORIES, Category } from "@/constants/categories";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  selected: Category | null;
  onSelect: (category: Category) => void;
};

export default function CategoryPicker({ selected, onSelect }: Props) {
  const [query, setQuery] = useState("");

  // Show results ONLY when searching
  const filtered =
    query.trim().length === 0
      ? []
      : CATEGORIES.filter((c) =>
          c.name.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <View style={styles.wrapper}>
      {/* Search input */}
      <TextInput
        placeholder="Search category"
        placeholderTextColor="#64748b"
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />

      {/* Hint */}
      {query.length === 0 && (
        <Text style={styles.hint}>Start typing to search categories</Text>
      )}

      {/* Category list (NO FlatList) */}
      {filtered.map((item) => {
        const active = selected?.id === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.row, active && styles.activeRow]}
            onPress={() => {
              onSelect(item);
              setQuery(item.name);
            }}
          >
            <View style={styles.left}>
              <Text style={styles.icon}>{item.icon}</Text>
              <Text style={styles.name}>{item.name}</Text>
            </View>

            {active && (
              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#22c55e"
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  search: {
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: 14,
    borderRadius: 14,
    fontSize: 15,
  },
  hint: {
    color: "#64748b",
    marginTop: 8,
    fontSize: 12,
    textAlign: "center",
  },
  row: {
    backgroundColor: "#0f172a",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  activeRow: {
    borderWidth: 1,
    borderColor: "#22c55e",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    fontSize: 22,
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});