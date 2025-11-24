import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { useStore } from "../store/useStore";
import HomeScreen from "../screens/HomeScreen";
import AddNoteScreen from "../screens/AddNoteScreen";
import EditNoteScreen from "../screens/EditNoteScreen";
import { Ionicons } from "@expo/vector-icons";
import SettingsScreen from "../screens/SettingsScreen";
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator<RootStackParamList>();
function HomeStackNavigator() {
  const { darkMode } = useStore();

  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: darkMode ? "#1e1e1e" : "#2196F3",
        },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
      }}
    >
      <HomeStack.Screen
        name="Main"
        component={HomeScreen}
        options={{ title: "Ghi chú của tôi" }}
      />
      <HomeStack.Screen
        name="AddNote"
        component={AddNoteScreen}
        options={{ title: "Thêm ghi chú" }}
      />
      <HomeStack.Screen
        name="EditNote"
        component={EditNoteScreen}
        options={{ title: "Chỉnh sửa ghi chú" }}
      />
    </HomeStack.Navigator>
  );
}

// Tab chính
export default function AppNavigator() {
  const { darkMode } = useStore();

  return (
    
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;
            if (route.name === "HomeTab") {
              iconName = focused ? "home" : "home-outline";
            } else {
              iconName = focused ? "settings" : "settings-outline";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#2196F3",
          tabBarInactiveTintColor: "gray",
          headerShown: false, 
          tabBarStyle: {
            backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
            borderTopColor: darkMode ? "#333" : "#ccc",
          },
        })}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{ title: "Trang chủ" }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: "Cài đặt",
            headerShown: true, 
            headerStyle: { backgroundColor: darkMode ? "#1e1e1e" : "#2196F3" },
            headerTintColor: "#fff",
            headerTitleAlign: "center",
          }}
        />
      </Tab.Navigator>
    
  );
}
