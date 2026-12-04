import { Pressable, StyleSheet, Text, View } from "react-native";

const ROLE_LABELS = {
    SuperAdmin: "Superadministrador",
    Admin: "Administrador",
    Client: "Cliente",
};

const ProfileScreen = ({ user, onLogout }) => (
    <View style={styles.container}>
        <View style={styles.card}>
            <Text style={styles.title}>CinemAPI</Text>
            <Text style={styles.name}>Hola, {user.name}</Text>
            <Text style={styles.role}>{ROLE_LABELS[user.role] ?? user.role}</Text>
            <Text style={styles.email}>{user.email}</Text>
            <Pressable style={styles.button} android_ripple={{ color: "#16213e" }} onPress={onLogout}>
                <Text style={styles.buttonText}>Cerrar sesión</Text>
            </Pressable>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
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
        marginBottom: 20,
    },
    name: {
        fontSize: 22,
        color: "#fff",
        fontWeight: "bold",
        marginBottom: 5,
    },
    role: {
        fontSize: 14,
        color: "#e94560",
        fontWeight: "bold",
        marginBottom: 5,
    },
    email: {
        fontSize: 14,
        color: "#888",
        marginBottom: 30,
    },
    button: {
        width: "100%",
        backgroundColor: "#0f3460",
        borderRadius: 12,
        padding: 14,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export default ProfileScreen;
