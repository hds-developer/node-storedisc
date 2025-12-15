/** Importa las funciones necesarias para utilizar el SDK de firestor. */
import 'dotenv/config'; // Habilita las variables de entorno.
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

// Configuración de firebase de la aplicación web.
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: "store-disc",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: "277451513322",
  appId: process.env.FIREBASE_APP_ID
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
// Inicializa firestore.
const db = getFirestore(app);  

export {db};