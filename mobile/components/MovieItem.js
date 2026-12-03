import { StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";

const MovieItem = ({ title, durationMinutes, imageUrl, synopsis }) => (
    <Card style={styles.card}>
        {imageUrl ? <Card.Cover source={{ uri: imageUrl }} /> : null}
        <Card.Title title={title} subtitle={`${durationMinutes} min`} />
        {synopsis ? (
            <Card.Content>
                <Text variant="bodyMedium" numberOfLines={3}>{synopsis}</Text>
            </Card.Content>
        ) : null}
    </Card>
);

const styles = StyleSheet.create({
    card: {
        marginBottom: 12,
    },
});

export default MovieItem;
