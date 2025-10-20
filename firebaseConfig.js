// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDAVUPmjvnMDcV9kkaR1IqlfsmauJKR57I",
  authDomain: "ifpe-55c46.firebaseapp.com",
  projectId: "ifpe-55c46",
  storageBucket: "ifpe-55c46.firebasestorage.app",
  messagingSenderId: "491888802021",
  appId: "1:491888802021:web:c2b907c089950704727c0c",
  measurementId: "G-NXBNSEHC49",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
