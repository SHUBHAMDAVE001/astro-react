// Firestore database operations for AstroGuide
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase-config";

const USERS_COLLECTION = "users";

/**
 * Save or update user profile data in Firestore
 */
export async function saveUserProfile(user) {
    if (!user || !user.uid) return;

    const userRef = doc(db, USERS_COLLECTION, user.uid);
    try {
        await setDoc(
            userRef,
            {
                uid: user.uid,
                name: user.name || user.displayName,
                email: user.email,
                photoURL: user.photoURL || user.picture,
                lastLogin: new Date().toISOString(),
            },
            { merge: true }
        );
        console.log("User profile saved to Firestore");
    } catch (e) {
        console.error("Error saving user profile: ", e);
    }
}

/**
 * Save birth details to the user's document
 */
export async function saveBirthData(userId, birthData) {
    if (!userId) return;

    const userRef = doc(db, USERS_COLLECTION, userId);
    try {
        await updateDoc(userRef, {
            birthData: birthData,
            updatedAt: new Date().toISOString(),
        });
        console.log("Birth data saved to Firestore");
    } catch (e) {
        try {
            await setDoc(
                userRef,
                {
                    birthData: birthData,
                    updatedAt: new Date().toISOString(),
                },
                { merge: true }
            );
            console.log("Birth data saved (created new doc)");
        } catch (innerError) {
            console.error("Error saving birth data: ", innerError);
        }
    }
}

/**
 * Get user profile and birth data
 */
export async function getUserProfile(userId) {
    if (!userId) return null;

    const userRef = doc(db, USERS_COLLECTION, userId);
    try {
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            console.log("No such user document!");
            return null;
        }
    } catch (e) {
        console.error("Error getting user document: ", e);
        return null;
    }
}
