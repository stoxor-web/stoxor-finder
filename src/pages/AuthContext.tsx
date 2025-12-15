import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, initializeAuth } from '../lib/firebase'; // Adjust path as needed

// Define the shape of the Auth Context
interface AuthContextType {
  currentUser: User | null;
  userId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  register: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<{ error: string | null }>;
}

// Create the Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Props for the Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false); // New state to track if initial auth check is complete

  // 1. Initial Authentication and Listener Setup
  useEffect(() => {
    // 1a. Run the initial sign-in logic (custom token or anonymous)
    initializeAuth().then(() => {
      setAuthReady(true);
    });

    // 1b. Set up the Firebase Auth state listener
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  // 2. Auth Methods Implementation

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      return { error: null };
    } catch (err: any) {
      console.error("Login Error:", err);
      return { error: 'Échec de la connexion. Veuillez vérifier votre email et votre mot de passe.' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      return { error: null };
    } catch (err: any) {
      console.error("Register Error:", err);
      // More specific error handling can be done here (e.g., weak-password, email-already-in-use)
      return { error: "Échec de l'inscription. L'adresse email est peut-être déjà utilisée." };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      await signOut(auth);
      return { error: null };
    } catch (err: any) {
      console.error("Logout Error:", err);
      return { error: 'Échec de la déconnexion.' };
    } finally {
      setIsLoading(false);
    }
  };

  // The value exposed by the context
  const value: AuthContextType = {
    currentUser,
    userId: currentUser ? currentUser.uid : null,
    isAuthenticated: !!currentUser,
    // The component is considered 'loading' until the initial auth check is complete
    isLoading: isLoading || !authReady,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Only render children when the initial auth check is done */}
      {authReady ? children : (
         <div className="flex items-center justify-center min-h-screen">
            <p className="text-xl">Vérification de l'authentification...</p>
         </div>
      )}
    </AuthContext.Provider>
  );
};

// Custom hook to use the context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};