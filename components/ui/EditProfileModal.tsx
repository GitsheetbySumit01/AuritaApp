import { View, TextInput, Button } from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { auth } from "@/config/firebase";
import { useState } from "react";

export default function EditProfileModal({ user }: any) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);

  const save = async () => {
    await updateDoc(doc(db, "users", auth.currentUser!.uid), {
      name,
      phone,
    });
  };

  return (
    <View>
      <TextInput value={name} onChangeText={setName} />
      <TextInput value={phone} onChangeText={setPhone} />
      <Button title="Save" onPress={save} />
    </View>
  );
}