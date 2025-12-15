// Authentication utilities
// Prepared for Firebase - currently uses localStorage fallback

export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AUTH_STORAGE_KEY = 'stoxor_auth';
const USERS_STORAGE_KEY = 'stoxor_users';

/**
 * Get stored users (localStorage fallback)
 */
function getStoredUsers(): Record<string, { password: string; user: User }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

/**
 * Save users to storage
 */
function saveUsers(users: Record<string, { password: string; user: User }>): void {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

/**
 * Get current auth state from storage
 */
export function getAuthState(): User | null {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

/**
 * Save auth state to storage
 */
function saveAuthState(user: User | null): void {
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

/**
 * Sign up with email and password (localStorage fallback)
 */
export async function signUp(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const users = getStoredUsers();
  
  if (users[email]) {
    return { user: null, error: 'Un compte existe déjà avec cet email' };
  }
  
  if (password.length < 6) {
    return { user: null, error: 'Le mot de passe doit contenir au moins 6 caractères' };
  }
  
  const user: User = {
    id: `user_${Date.now()}`,
    email,
    createdAt: new Date().toISOString(),
  };
  
  users[email] = { password, user };
  saveUsers(users);
  saveAuthState(user);
  
  return { user, error: null };
}

/**
 * Sign in with email and password (localStorage fallback)
 */
export async function signIn(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const users = getStoredUsers();
  const stored = users[email];
  
  if (!stored) {
    return { user: null, error: 'Aucun compte trouvé avec cet email' };
  }
  
  if (stored.password !== password) {
    return { user: null, error: 'Mot de passe incorrect' };
  }
  
  saveAuthState(stored.user);
  return { user: stored.user, error: null };
}

/**
 * Sign out
 */
export async function signOut(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300));
  saveAuthState(null);
}

/**
 * Subscribe to auth state changes (for React context)
 */
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  // Initial call
  callback(getAuthState());
  
  // Listen for storage changes (cross-tab sync)
  const handler = (e: StorageEvent) => {
    if (e.key === AUTH_STORAGE_KEY) {
      callback(e.newValue ? JSON.parse(e.newValue) : null);
    }
  };
  
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}
