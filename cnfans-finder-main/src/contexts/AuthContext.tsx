import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, getAuthState, signIn, signUp, signOut, onAuthStateChange } from '@/lib/auth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  register: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial auth state
    const initialUser = getAuthState();
    setUser(initialUser);
    setIsLoading(false);

    // Subscribe to auth changes
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    const { user, error } = await signIn(email, password);
    if (user) {
      setUser(user);
    }
    setIsLoading(false);
    return { error };
  };

  const register = async (email: string, password: string) => {
    setIsLoading(true);
    const { user, error } = await signUp(email, password);
    if (user) {
      setUser(user);
    }
    setIsLoading(false);
    return { error };
  };

  const logout = async () => {
    setIsLoading(true);
    await signOut();
    setUser(null);
    setIsLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
