import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import LoginScreen from "./screens/LoginScreen";
import ProfileScreen from "./screens/ProfileScreen";

const App = () => {
    const [session, setSession] = useState(null);

    const handleLogin = (newSession) => {
        setSession(newSession);
    };

    const handleLogout = () => {
        setSession(null);
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            {session
                ? <ProfileScreen user={session.user} onLogout={handleLogout} />
                : <LoginScreen onLogin={handleLogin} />}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1a1a2e",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
});

export default App;
