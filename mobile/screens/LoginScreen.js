import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { login } from "../api/authApi";

const LoginScreen = ({ onLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleEmailChange = (value) => {
        setEmail(value);
        setError(null);
    };

    const handlePasswordChange = (value) => {
        setPassword(value);
        setError(null);
    };

    const handleLogin = async () => {
        if (email.trim() === "" || password === "") {
            setError("Completá email y contraseña");
            return;
        }
        setLoading(true);
        try {
            const session = await login({ email, password });
            onLogin(session);
        } catch (loginError) {
            setError(loginError.message);
            setLoading(false);
        }
    };

    return (
        <View style={styles.card}>
            <Text style={styles.title}>CinemAPI</Text>
            <Text style={styles.subtitle}>Iniciá sesión</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#888"
                value={email}
                onChangeText={handleEmailChange}
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address" />
            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#888"
                value={password}
                onChangeText={handlePasswordChange}
                autoComplete="password"
                secureTextEntry />
            {error && <Text style={styles.error}>{error}</Text>}
            <Pressable
                style={styles.button}
                android_ripple={{ color: "#c73652" }}
                onPress={handleLogin}
                disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Iniciar sesión</Text>}
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: "100%",
        backgroundColor: "#16213e",
        borderRadius: 20,
        padding: 30,
        alignItems: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#e94560",
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: "#aaa",
        marginBottom: 25,
    },
    input: {
        width: "100%",
        backgroundColor: "#0f3460",
        borderRadius: 12,
        padding: 15,
        fontSize: 16,
        color: "#fff",
        marginBottom: 15,
    },
    error: {
        width: "100%",
        color: "#ff8a8a",
        marginBottom: 10,
    },
    button: {
        width: "100%",
        backgroundColor: "#e94560",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        marginTop: 5,
    },
    buttonText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "bold",
    },
});

export default LoginScreen;
