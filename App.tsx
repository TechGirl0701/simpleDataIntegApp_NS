import { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function Index() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const pickImage = async () => {
    setErrorMsg(null);

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      setErrorMsg("Permission denied. Please allow access to photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Picker Demo</Text>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Pick an Image</Text>
      </TouchableOpacity>

      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <Text style={styles.placeholder}>No image selected yet.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F7", // soft pink background
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4A3F45", // soft dark rose
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#F7C6D0", // pastel pink
    borderColor: "#F9A8C3", // warm rose border
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8, // square-ish
    marginBottom: 15,
  },
  buttonText: {
    color: "#4A3F45",
    fontSize: 18,
    fontWeight: "600",
  },
  error: {
    marginTop: 10,
    color: "red",
    fontSize: 14,
  },
  placeholder: {
    marginTop: 20,
    fontSize: 16,
    color: "#6B5A60",
  },
  image: {
    width: 260,
    height: 260,
    borderRadius: 10,
    marginTop: 20,
    borderWidth: 2,
    borderColor: "#F9A8C3",
  },
});
