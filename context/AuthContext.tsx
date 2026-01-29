import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

type User = {
  id: string;
  username: string;
};

type AuthContextType = {
  user: User | null | undefined;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // 🔥 undefined = loading
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    (async () => {
      const data = await AsyncStorage.getItem("currentUser");
      if (data) setUser(JSON.parse(data));
      else setUser(null);
    })();
  }, []);

  const login = async (username: string, password: string) => {
    const users = JSON.parse(
      (await AsyncStorage.getItem("users")) || "[]"
    );

    const found = users.find(
      (u: any) => u.username === username && u.password === password
    );

    if (!found) return false;

    const userData = { id: found.id, username: found.username };
    await AsyncStorage.setItem("currentUser", JSON.stringify(userData));
    setUser(userData);
    return true;
  };

  const logout = async () => {
    await AsyncStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);