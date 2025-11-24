import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../types";
import { useState } from "react";
import { useStore } from "../store/useStore";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type EditScreenRouteProp = RouteProp<RootStackParamList, "EditNote">;

export default function EditNoteScreen() {
  const route = useRoute<EditScreenRouteProp>();
  const { note } = route.params;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const { modifyNote, darkMode, fontSize } = useStore();
  const navigation = useNavigation();

  const bgColor = darkMode ? "#121212" : "#f2f2f2";
  const inputBg = darkMode ? "#1e1e1e" : "#ffffff";
  const textColor = darkMode ? "#ffffff" : "#000000";

  const handleUpdate = async () => {
    if (!title.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập tiêu đề cho ghi chú");
      return;
    }
    await modifyNote(note.id, title, content);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: inputBg,
            color: textColor,
            fontSize: fontSize,
            fontWeight: "bold",
          },
        ]}
        value={title}
        onChangeText={setTitle}
        placeholder="Tiêu đề"
      />
      <TextInput
        style={[
          styles.input,
          styles.contentInput,
          { backgroundColor: inputBg, color: textColor, fontSize: fontSize },
        ]}
        value={content}
        onChangeText={setContent}
        multiline
        placeholder="Nội dung"
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.btn, styles.btnCancel]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color="white" />
          <Text style={styles.btnText}>Hủy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.btnSave]}
          onPress={handleUpdate}
        >
          <Ionicons name="save" size={24} color="white" />
          <Text style={styles.btnText}>Lưu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  contentInput: { height: 200, textAlignVertical: "top" },
  buttonContainer: { flexDirection: "row", justifyContent: "center", gap: 20 },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  btnCancel: { backgroundColor: "#757575" },
  btnSave: { backgroundColor: "#2196F3" },
  btnText: { color: "white", marginLeft: 5, fontWeight: "bold" },
});
