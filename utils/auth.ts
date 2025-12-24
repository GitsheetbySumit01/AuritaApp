import { signInAnonymously } from "firebase/auth";
import { auth } from "@/config/firebase";

export const signInGuest = async (): Promise<string> => {
  if (auth.currentUser) {
    // already logged in (email or anonymous)
    return auth.currentUser.uid;
  }

  const result = await signInAnonymously(auth);
  return result.user.uid;
};
