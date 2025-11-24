import { StyleSheet, Switch, Text, View } from "react-native";
import { useStore } from "../store/useStore";
import Slider from "@react-native-community/slider";
export default function SettingsScreen() {
    const { darkMode, setDarkMode, fontSize, setFontSize } = useStore();
  
    const bgColor = darkMode ? '#121212' : '#f2f2f2';
    const textColor = darkMode ? '#ffffff' : '#000000';
    const cardColor = darkMode ? '#1e1e1e' : '#ffffff';
  
    return (
      <View style={[styles.container, { backgroundColor: bgColor }]}>
        <View style={[styles.section, { backgroundColor: cardColor }]}>
          <Text style={[styles.label, { color: textColor, fontSize: fontSize }]}>Chế độ tối</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={darkMode ? '#2196F3' : '#f4f3f4'}
          />
        </View>
  
        <View style={[styles.section, { backgroundColor: cardColor, flexDirection: 'column', alignItems: 'stretch' }]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={[styles.label, { color: textColor, fontSize: fontSize }]}>Cỡ chữ</Text>
            <Text style={{ color: textColor, fontSize: fontSize, fontWeight: 'bold' }}>{fontSize}</Text>
          </View>
          
          <Slider
            style={{ width: '100%', height: 40 }}
            minimumValue={12}
            maximumValue={36}
            step={2}
            value={fontSize}
            onValueChange={setFontSize}
            minimumTrackTintColor="#2196F3"
            maximumTrackTintColor="#000000"
          />
          <Text style={{ textAlign: 'center', marginTop: 10, color: textColor, fontSize: fontSize }}>
            Văn bản mẫu hiển thị
          </Text>
        </View>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    section: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderRadius: 10,
      marginBottom: 20,
      elevation: 2,
    },
    label: { fontWeight: '500' },
  });