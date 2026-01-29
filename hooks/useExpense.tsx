import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

export function useExpenses() {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<any[]>([]);

  const key = `expenses_${user?.id}`;

  useEffect(() => {
    if (!user) return;
    AsyncStorage.getItem(key).then(data => {
      setExpenses(data ? JSON.parse(data) : []);
    });
  }, [user]);

  const addExpense = async (expense: any) => {
    const updated = [...expenses, expense];
    setExpenses(updated);
    await AsyncStorage.setItem(key, JSON.stringify(updated));
  };

  const deleteExpense = async (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    await AsyncStorage.setItem(key, JSON.stringify(updated));
  };

  return { expenses, addExpense, deleteExpense };
}