import EntityForm from "../ui/entityForm/EntityForm";
import { movieFormFields } from "./movieFields";
import { initialForm } from "./NewMovieData";
import { useEntityList } from "../../hooks/useEntityList";
import { getAllGenres } from "../../api/genreApi";

const NewMovie = ({ onAddMovie }) => {
    const { list: genres } = useEntityList(getAllGenres, "No se pudieron cargar los géneros.");

    return (
        <EntityForm
            title="Agregar Nueva Película"
            submitLabel="Guardar Película"
            fields={movieFormFields}
            initialValues={initialForm}
            optionsSources={{ genres }}
            showMissingFields
            onSubmit={onAddMovie}
        />
    );
};

export default NewMovie;
