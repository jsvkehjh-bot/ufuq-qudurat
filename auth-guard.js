import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD9A8oPSBc4arhj7lndIVbcThpI7Gx8riM",
  authDomain: "ufuq-qudurat.firebaseapp.com",
  projectId: "ufuq-qudurat",
  storageBucket: "ufuq-qudurat.firebasestorage.app",
  messagingSenderId: "587668765677",
  appId: "1:587668765677:web:a3e50a53a6a36d2a2dc5e4",
  measurementId: "G-Z1FP862C7L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.replace("./login.html");
    return;
  }
  currentUser = user;
  window.ufuqUser = user;
  window.dispatchEvent(new CustomEvent("ufuq:auth-ready", { detail: user }));
});

window.ufuqSaveResult = async function (payload = {}) {
  if (!currentUser) return null;
  return await addDoc(collection(db, "results"), {
    uid: currentUser.uid,
    email: currentUser.email || "",
    name: currentUser.displayName || currentUser.email?.split("@")[0] || "طالب",
    groupCode: payload.groupCode || "",
    sectionType: payload.sectionType || "mixed",
    score: payload.score ?? 0,
    total: payload.total ?? 0,
    createdAt: serverTimestamp()
  });
};

window.ufuqLogout = async function () {
  await signOut(auth);
  window.location.replace("./login.html");
};
