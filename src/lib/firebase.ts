import { initializeApp } from 'firebase/app';
// Importez tous les SDKs dont vous avez besoin, ici Auth et Firestore
import { getAuth, signInWithCustomToken, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// --- Global variables provided by the environment (MANDATORY) ---
// Ces variables sont lues par le système pour obtenir la configuration et le token d'authentification
declare const __firebase_config: string;
declare const __initial_auth_token: string | undefined;

// Parse the configuration from the global string
// C'est ici que votre configuration est chargée
const firebaseConfig = JSON.parse(
  typeof __firebase_config !== 'undefined'
    ? __firebase_config
    : '{}' // Fallback to empty object if not defined
);

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

/**
 * Initializes the Firebase authentication state by attempting to sign in
 * with the provided custom token or falling back to anonymous sign-in.
 */
export async function initializeAuth() {
  try {
    if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
      // Use the custom token provided by the environment for authentication
      await signInWithCustomToken(auth, __initial_auth_token);
      console.log("Firebase Auth initialized with custom token.");
    } else {
      // Fallback to anonymous sign-in if no custom token is available
      await signInAnonymously(auth);
      console.log("Firebase Auth initialized anonymously.");
    }
  } catch (error) {
    console.error("Error during Firebase Auth initialization:", error);
    // You might want to handle this error in a more user-friendly way
  }
}