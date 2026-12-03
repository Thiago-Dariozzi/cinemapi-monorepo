import { StyleSheet } from "react-native";
import { Card, Chip, Text } from "react-native-paper";
import { formatDateTime, formatMoney, seatLabel } from "../utils/format";

const STATUS_LABELS = { Confirmed: "Confirmada", Cancelled: "Cancelada" };

const PurchaseItem = ({ movieTitle, screenName, startTime, total, status, tickets }) => {
    const seats = tickets.map(seatLabel).join(", ");

    return (
        <Card style={styles.card}>
            <Card.Title title={movieTitle} subtitle={`${formatDateTime(startTime)} · ${screenName}`} />
            <Card.Content>
                <Text variant="bodyMedium">Butacas: {seats}</Text>
                <Text variant="bodyMedium">Total: {formatMoney(total)}</Text>
                <Chip style={styles.chip} compact>{STATUS_LABELS[status] ?? status}</Chip>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 12,
    },
    chip: {
        alignSelf: "flex-start",
        marginTop: 8,
    },
});

export default PurchaseItem;
