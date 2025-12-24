import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/config/firebase";

export const useUser = () => {
  const [user, setUser] = useState<any>(undefined);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        return;
      }

      // 🚀 INSTANT render using auth data
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || "",
        phone: "",
        membership: "basic",
        walletBalance: 0,
        visits: 0,
        credits: 0,
      });

      // 🔄 Fetch Firestore in background
      const ref = doc(db, "users", firebaseUser.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setUser((prev: any) => ({
          ...prev,
          ...snap.data(),
        }));
      }
    });

    return unsub;
  }, []);

  return user;
};
