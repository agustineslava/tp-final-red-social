/**
 * firebase.js
 * Configuración de Firebase para Memegram.
 * Inicializa la app y exporta la instancia de Authentication
 * que usan las pantallas para manejar la sesión.
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';



const firebaseConfig = {
  apiKey: "AIzaSyBn4wCyTWINrZxap6skJXT0ttnOtCan5Zc",
  authDomain: "tp-final-red-social.firebaseapp.com",
  projectId: "tp-final-red-social",
  storageBucket: "tp-final-red-social.firebasestorage.app",
  messagingSenderId: "536037776433",
  appId: "1:536037776433:web:66b43ebb727f69609a0910"
};

// Evita inicializar la app dos veces cuando Expo recarga el código
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// La sesión se guarda en AsyncStorage para que no se pierda cuando se cierra la app
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code !== 'auth/already-initialized') throw error;
  auth = getAuth(app);
}

export { app, auth };
