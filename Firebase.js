
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDItW3LgHzZOpBAjdeNkUufSKJXzoGX2AE",
  authDomain: "netra-7f36c.firebaseapp.com",
  databaseURL: "https://netra-7f36c-default-rtdb.firebaseio.com",
  projectId: "netra-7f36c",
  storageBucket: "netra-7f36c.firebasestorage.app",
  messagingSenderId: "60996646629",
  appId: "1:60996646629:web:9de16973fbad74dcf2c60c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Register User
async function registerUser(name, email, password) {
  const credential = await createUserWithEmailAndPassword(
    auth, email, password
  );

  await setDoc(doc(db, "users", credential.user.uid), {
    name,
    email,
    createdAt: serverTimestamp()
  });

  return credential.user;
}

// Login User
async function loginUser(email, password) {
  const credential = await signInWithEmailAndPassword(
    auth, email, password
  );

  return credential.user;
}

// Logout User
function logoutUser() {
  return signOut(auth);
}

// Monitor Login Status
function watchLoginStatus(callback) {
  return onAuthStateChanged(auth, callback);
}

// Export Firebase Functions
export {
  auth,
  db,
  registerUser,
  loginUser,
  logoutUser,
  watchLoginStatus
};
