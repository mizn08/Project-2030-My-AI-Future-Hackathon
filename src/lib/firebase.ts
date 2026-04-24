import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, addDoc, query, orderBy, limit, getDocs } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

export async function signIn() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Create/update user doc
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(userRef, {
        updatedAt: serverTimestamp()
      });
    }
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
}

export async function logout() {
  await signOut(auth);
}

export async function saveConversation(userId: string, prompt: string, response: string) {
  try {
    const convRef = collection(db, 'users', userId, 'conversations');
    await addDoc(convRef, {
      prompt,
      response,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error saving conversation:', error);
    throw error;
  }
}

export async function getConversationHistory(userId: string) {
  try {
    const convRef = collection(db, 'users', userId, 'conversations');
    const q = query(convRef, orderBy('createdAt', 'desc'), limit(10));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching conversation history:', error);
    throw error;
  }
}
