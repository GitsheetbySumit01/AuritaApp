import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCeBCMWLkalLjkDrBYiUzzJSCOi_3bjAxM",
  authDomain: "aurita-49b65.firebaseapp.com",
  projectId: "aurita-49b65",
  storageBucket: "aurita-49b65.appspot.com",
  messagingSenderId: "151494482792",
  appId: "1:151494482792:web:71c0d72f4ca76e3a0fd4dd",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;