import { useCallback } from "react";
import { FlatList, StyleSheet } from "react-native";
import { getMyPurchases } from "../api/purchaseApi";
import ListState from "../components/ListState";
import PurchaseItem from "../components/PurchaseItem";
import { useApiList } from "../hooks/useApiList";

const MyPurchasesScreen = ({ token }) => {
    const fetchPurchases = useCallback(() => getMyPurchases(token), [token]);
    const { items, loading, error, reload } = useApiList(fetchPurchases);

    return (
        <FlatList
            style={styles.list}
            contentContainerStyle={styles.content}
            data={error ? [] : items}
            keyExtractor={(purchase) => purchase.id}
            renderItem={({ item }) => <PurchaseItem {...item} />}
            ListEmptyComponent={<ListState loading={loading} error={error} emptyMessage="Todavía no compraste entradas" />}
            refreshing={false}
            onRefresh={reload} />
    );
};

const styles = StyleSheet.create({
    list: {
        backgroundColor: "#1a1a2e",
    },
    content: {
        padding: 16,
    },
});

export default MyPurchasesScreen;
