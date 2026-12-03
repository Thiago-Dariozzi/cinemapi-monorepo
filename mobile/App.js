import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { MD3DarkTheme, PaperProvider } from "react-native-paper";
import BillboardScreen from "./screens/BillboardScreen";
import LoginScreen from "./screens/LoginScreen";
import MyPurchasesScreen from "./screens/MyPurchasesScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

const COLORS = {
    background: "#1a1a2e",
    card: "#16213e",
    primary: "#e94560",
};

const navigationTheme = {
    ...DarkTheme,
    colors: { ...DarkTheme.colors, background: COLORS.background, card: COLORS.card, primary: COLORS.primary },
};

const paperTheme = {
    ...MD3DarkTheme,
    colors: { ...MD3DarkTheme.colors, primary: COLORS.primary },
};

const TAB_ICONS = {
    Cartelera: "film-outline",
    "Mis entradas": "ticket-outline",
    Perfil: "person-outline",
};

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} color={color} size={size} />,
});

const App = () => {
    const [session, setSession] = useState(null);

    const handleLogin = (newSession) => {
        setSession(newSession);
    };

    const handleLogout = () => {
        setSession(null);
    };

    const isClient = session?.user.role === "Client";

    return (
        <PaperProvider theme={paperTheme}>
            <StatusBar style="light" />
            {session ? (
                <NavigationContainer theme={navigationTheme}>
                    <Tab.Navigator screenOptions={screenOptions}>
                        <Tab.Screen name="Cartelera" component={BillboardScreen} />
                        {isClient && (
                            <Tab.Screen name="Mis entradas">
                                {() => <MyPurchasesScreen token={session.token} />}
                            </Tab.Screen>
                        )}
                        <Tab.Screen name="Perfil">
                            {() => <ProfileScreen user={session.user} onLogout={handleLogout} />}
                        </Tab.Screen>
                    </Tab.Navigator>
                </NavigationContainer>
            ) : (
                <View style={styles.container}>
                    <LoginScreen onLogin={handleLogin} />
                </View>
            )}
        </PaperProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
});

export default App;
