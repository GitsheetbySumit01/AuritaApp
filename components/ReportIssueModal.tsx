import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Colors } from "@/constants/colors";

export default function ReportIssueModal({ visible, onClose }: any) {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");

  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission required", "Allow gallery access to attach image");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <Modal transparent animationType="slide" visible={visible}>
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.3)",
          justifyContent: "flex-end",
        }}
      >
        <View
          style={{
            backgroundColor: Colors.white,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            padding: 20,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: "700" }}>
            Report an Issue
          </Text>

          {/* Description */}
          <Text style={{ marginTop: 16, color: Colors.textLight }}>
            Issue Description
          </Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Explain your issue..."
            multiline
            style={{
              height: 120,
              borderRadius: 16,
              padding: 14,
              backgroundColor: Colors.primarySoft,
              marginTop: 8,
            }}
          />

          {/* Attach Image */}
          <TouchableOpacity
            onPress={pickImage}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 16,
            }}
          >
            <Ionicons
              name="image-outline"
              size={22}
              color={Colors.primary}
            />
            <Text style={{ marginLeft: 8, color: Colors.primary }}>
              Attach Image
            </Text>
          </TouchableOpacity>

          {/* IMAGE PREVIEW */}
          {image && (
            <Image
              source={{ uri: image }}
              style={{
                marginTop: 12,
                height: 140,
                borderRadius: 14,
              }}
            />
          )}

          {/* SUBMIT */}
          <TouchableOpacity
            style={{
              marginTop: 24,
              backgroundColor: Colors.primary,
              padding: 16,
              borderRadius: 18,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "600", fontSize: 16 }}>
              Submit Ticket
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} style={{ marginTop: 14 }}>
            <Text style={{ textAlign: "center", color: Colors.textLight }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
