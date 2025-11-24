import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Note, RootStackParamList } from "../types";
import { useStore } from "../store/useStore";
import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, "Main">;

export default function HomeScreen() {
  const { notes, darkMode, fontSize, removeNote, fetchNotes } = useStore();
  const navigation = useNavigation<HomeScreenProp>();

  const bgColor = darkMode ? "#121212" : "#f2f2f2";
  const cardColor = darkMode ? "#1e1e1e" : "#ffffff";
  const textColor = darkMode ? "#ffffff" : "#000000";

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleDelete = (id: number) => {
    Alert.alert("Xóa ghi chú", "Bạn có chắc chắn muốn xóa?", [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", style: "destructive", onPress: () => removeNote(id) },
    ]);
  };

  const renderItem = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={() => navigation.navigate("EditNote", { note: item })}
    >
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: textColor, fontSize: fontSize }]}>
          {item.title}
        </Text>
        <Text
          numberOfLines={2}
          style={[
            styles.content,
            { color: textColor, fontSize: fontSize * 0.9, opacity: 0.7 },
          ]}
        >
          {item.content}
        </Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)}>
        <Ionicons name="trash-outline" size={24} color="red" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddNote")}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    flexDirection: "row",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    elevation: 2, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  title: { fontWeight: "bold", marginBottom: 4 },
  content: {},
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#2196F3",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
