import { initializeApp } from 'firebase/app';
// Importez les SDKs dont vous avez besoin : Auth et Firestore.
import { getAuth, signInWithCustomToken, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// --- Variables globales fournies par l'environnement (OBLIGATOIRE) ---
// La configuration réelle est injectée dans __firebase_config au lieu d'être codée en dur.
declare const __firebase_config: string;
declare const __initial_auth_token: string | undefined;

// Charger la configuration à partir de la variable globale
const firebaseConfig = JSON.parse(
  typeof __firebase_config !== 'undefined'
    ? __firebase_config
    : '{}'
);

// Initialiser l'application Firebase
export const app = initializeApp(firebaseConfig);

// Initialiser les services Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);

/**
 * Initialise l'état d'authentification Firebase en essayant de se connecter
 * avec le jeton personnalisé fourni ou en se rabattant sur la connexion anonyme.
 */
export async function initializeAuth() {
  try {
    if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
      // Utiliser le jeton personnalisé fourni par l'environnement
      await signInWithCustomToken(auth, __initial_auth_token);
      console.log("Firebase Auth initialized with custom token.");
    } else {
      // Se rabattre sur la connexion anonyme si aucun jeton n'est disponible
      await signInAnonymously(auth);
      console.log("Firebase Auth initialized anonymously.");
    }
  } catch (error) {
    console.error("Error during Firebase Auth initialization:", error);
  }
}