
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, updateDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { User, UserRole, Profile } from '../types';

/**
 * Fix: Added initDatabase export
 */
export const initDatabase = () => {
  if (!localStorage.getItem('WA_DATABASE')) {
    localStorage.setItem('WA_DATABASE', JSON.stringify([]));
  }
};

/**
 * Fix: Added generateCertificateId export
 */
export const generateCertificateId = () => {
  return 'CERT-' + Math.random().toString(36).substring(2, 9).toUpperCase();
};

/**
 * Fix: Added saveCertificateRecord export
 */
export const saveCertificateRecord = (record: any) => {
  const records = JSON.parse(localStorage.getItem('WA_CERT_RECORDS') || '[]');
  records.push(record);
  localStorage.setItem('WA_CERT_RECORDS', JSON.stringify(records));
};

/**
 * Fix: Added getDeviceHash export
 */
export const getDeviceHash = () => {
  return btoa(navigator.userAgent).substring(0, 16);
};

/**
 * Fix: Added getExistingCertificateRecord export
 */
export const getExistingCertificateRecord = (studentId: string, course: string) => {
  const records = JSON.parse(localStorage.getItem('WA_CERT_RECORDS') || '[]');
  return records.find((r: any) => r.studentId === studentId && r.course === course);
};

const syncLocalSession = (user: any | null) => {
  if (user) {
    localStorage.setItem('wa_logged_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('wa_logged_user');
  }
};

export const authService = {
  async loginEmail(email: string, pass: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const profile = await this.getCurrentProfile();
      syncLocalSession(profile);
      return { data: userCredential, profile };
    } catch (error) {
      return { error };
    }
  },

  async signUpEmail(email: string, pass: string, fullName: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const user = userCredential.user;
      
      // Create profile in Firestore
      const profileData = {
        uid: user.uid,
        email: email,
        full_name: fullName,
        role: 'student',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      await setDoc(doc(db, "users", user.uid), profileData);
      return { data: userCredential };
    } catch (error) {
      return { error };
    }
  },

  async loginWithCode(studentCode: string, pin: string) {
    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("student_code", "==", studentCode), where("pin", "==", pin));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { error: new Error("Invalid student code or PIN.") };
      }

      const userData = querySnapshot.docs[0].data();
      const email = userData.email;

      const userCredential = await signInWithEmailAndPassword(auth, email, "W@nky2026");
      const profile = await this.getCurrentProfile();
      syncLocalSession(profile);
      return { data: userCredential, profile };
    } catch (error) {
      return { error };
    }
  },

  async linkCode(studentCode: string, pin: string) {
    const infRegex = /^WA-INF-2025-(00[0-9][1-9]|0[0-9][0-9]|0100)$/;
    if (!infRegex.test(studentCode)) {
      return { error: new Error("Code is out of valid institutional range.") };
    }

    if (!auth.currentUser) return { error: new Error("Must be logged in to link a code.") };

    try {
      const docRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(docRef, {
        student_code: studentCode,
        pin: pin,
        code_locked: true,
        updated_at: new Date().toISOString()
      });
      return { success: true };
    } catch (error) {
      return { error };
    }
  },

  async getCurrentProfile(): Promise<User | null> {
    if (!auth.currentUser) return null;
    try {
      const docRef = doc(db, "users", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const profile = docSnap.data();
        return {
          id: auth.currentUser.uid,
          email: profile.email,
          name: profile.full_name,
          idNumber: profile.student_code || 'N/A',
          accessCode: profile.student_code,
          courseCode: profile.course_code,
          role: profile.role,
          code_locked: profile.code_locked,
          access: profile.is_active !== false,
          notes: '',
          quizScores: {},
          joinedDate: profile.created_at,
          courses: [],
          created_at: profile.created_at,
          updated_at: profile.updated_at
        } as unknown as User;
      }
      
      return {
        id: auth.currentUser.uid,
        email: auth.currentUser.email || '',
        name: auth.currentUser.displayName || 'Student',
        idNumber: 'PENDING',
        role: 'student',
        code_locked: false,
        joinedDate: new Date().toISOString(),
        courses: [],
        notes: '',
        quizScores: {},
        created_at: '',
        updated_at: ''
      } as User;
    } catch (e) {
      return null;
    }
  },

  async logout() {
    await signOut(auth);
    syncLocalSession(null);
  }
};

export const getSession = (): User | null => {
  const userStr = localStorage.getItem('wa_logged_user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr) as User;
  } catch {
    return null;
  }
};
