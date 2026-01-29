export type Category = {
  id: string;
  name: string;
  icon: string;
};

export const CATEGORIES: Category[] = [
  { id: "food", name: "Food", icon: "🍔" },
  { id: "rent", name: "Rent", icon: "🏠" },
  { id: "travel", name: "Travel", icon: "🚗" },
  { id: "shopping", name: "Shopping", icon: "🛍️" },
  { id: "health", name: "Health", icon: "💊" },
  { id: "entertainment", name: "Entertainment", icon: "🎮" },
  { id: "education", name: "Education", icon: "📚" },
  { id: "utilities", name: "Utilities", icon: "💡" },
  { id: "others", name: "Others", icon: "📦" },
  { id: "income", name: "Income", icon: "💰" },
];