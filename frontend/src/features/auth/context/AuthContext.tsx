
import { createContext, useState } from "react";

type User = {
  name:string
  email: string;
  password?:string;
  role?: "admin";
};

type AuthContextType = {
  user: User | null;
  login: (userData: User,token:string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
    const [,setToken]=useState<string | null>(null);
    const login = (userData: User,token:string) => {
    setUser(userData);
    setToken(token)
  };

  const logout = () => {
    setUser(null);
    setToken(null)
    localStorage.clear()
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };
export default AuthContext;
