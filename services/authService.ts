
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';

export const authService = {
  // Login par Email/Pass standard
  async loginEmail(email: string, pass: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const profile = await this.getCurrentProfile();
      return { data: userCredential, profile };
    } catch (error) {
      return { error };
    }
  },

  // Login par Code Étudiant + PIN
  async loginWithCode(code: string, pin: string) {
    try {
      // 1. Find user by student_code and pin in Firestore
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("student_code", "==", code), where("pin", "==", pin));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { error: new Error("Invalid student code or PIN.") };
      }

      const userData = querySnapshot.docs[0].data();
      const email = userData.email;

      // 2. Sign in with the retrieved email and the default password
      // Note: The migration script sets password to "W@nky2026"
      const userCredential = await signInWithEmailAndPassword(auth, email, "W@nky2026");
      const profile = await this.getCurrentProfile();
      return { data: userCredential, profile };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, "users");
      return { error };
    }
  },

  async getCurrentProfile() {
    if (!auth.currentUser) return null;
    try {
      const docRef = doc(db, "users", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${auth.currentUser.uid}`);
      return null;
    }
  }
};
