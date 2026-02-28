// Auth service – Google Sign-In & Sign-Out
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase-config";
import { saveUserProfile, getUserProfile } from "./db";

/**
 * Sign in with Google popup
 * @returns {{ user, birthData }} – the normalised user object and optional birthData
 */
export async function loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const userData = {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        picture: user.photoURL,
        provider: "google",
    };

    // Persist to Firestore
    await saveUserProfile(userData);

    // Check for existing birth data
    const profile = await getUserProfile(user.uid);
    const birthData = profile?.birthData ?? null;

    return { user: userData, birthData };
}

/**
 * Sign out
 */
export async function logoutUser() {
    await signOut(auth);
}
