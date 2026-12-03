import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const ListState = ({ loading, error, emptyMessage }) => {
    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator color="#e94560" />
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <Text style={error ? styles.error : styles.message}>{error ?? emptyMessage}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 40,
        alignItems: "center",
    },
    message: {
        color: "#aaa",
        fontSize: 16,
    },
    error: {
        color: "#ff8a8a",
        fontSize: 16,
        textAlign: "center",
    },
});

export default ListState;
