import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, userType: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      id: '1',
      name: 'Usuario Demo',
      email: email,
      userType: 'farmer',
      balance: 150,
      location: 'Cusco, Perú'
    });
  };

  const register = async (name: string, email: string, password: string, userType: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      id: '1',
      name: name,
      email: email,
      userType: userType as 'farmer' | 'merchant' | 'consumer',
      balance: 100,
      location: 'Cusco, Perú'
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
