import { env } from "@/shared/config/env";
import { FirebaseOptions, initializeApp } from "firebase/app";
import { getAuth, setPersistence, inMemoryPersistence } from "firebase/auth";
import { getStorage } from "firebase/storage";

/*
 *   Configuração do Firebase (Aplicação React)
 */

const firebaseConfig: FirebaseOptions = {
  apiKey: env.firebase.apiKey,
  authDomain: env.firebase.authDomain,
  projectId: env.firebase.projectId,
  storageBucket: env.firebase.storageBucket,
  messagingSenderId: env.firebase.messagingSenderId,
  appId: env.firebase.appId,
  measurementId: env.firebase.measurementId,
};

const FIREBASE_APP = initializeApp(firebaseConfig);
const FIREBASE_AUTH = getAuth(FIREBASE_APP);

// Configura a persistência como NONE para não manter o estado de autenticação entre recargas ou reinícios
setPersistence(FIREBASE_AUTH, inMemoryPersistence).catch((error) => {
  console.error("Erro ao configurar persistência do Firebase Auth:", error);
});

const FIREBASE_STORAGE = getStorage(FIREBASE_APP);

export { FIREBASE_APP, FIREBASE_AUTH, FIREBASE_STORAGE };
