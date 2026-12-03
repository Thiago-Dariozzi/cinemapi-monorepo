import { FlatList, StyleSheet } from "react-native";
import { getActiveMovies } from "../api/movieApi";
import ListState from "../components/ListState";
import MovieItem from "../components/MovieItem";
import { useApiList } from "../hooks/useApiList";

const BillboardScreen = () => {
    const { items, loading, error, reload } = useApiList(getActiveMovies);

    return (
        <FlatList
            style={styles.list}
            contentContainerStyle={styles.content}
            data={error ? [] : items}
            keyExtractor={(movie) => movie.id}
            renderItem={({ item }) => <MovieItem {...item} />}
            ListEmptyComponent={<ListState loading={loading} error={error} emptyMessage="No hay películas en cartelera" />}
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

export default BillboardScreen;
