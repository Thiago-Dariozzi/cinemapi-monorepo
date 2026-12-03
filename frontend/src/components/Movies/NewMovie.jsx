import { useState } from "react";
import EntityForm from "../ui/entityForm/EntityForm";
import ExternalMovieSearch from "./externalMovieSearch/ExternalMovieSearch";
import { movieFormFields } from "./movieFields";
import { initialForm } from "./NewMovieData";
import { useEntityList } from "../../hooks/useEntityList";
import { getAllGenres } from "../../api/genreApi";
import { getExternalMovie } from "../../api/movieApi";
import { errorToast, successToast } from "../ui/notifications";

const toFormValues = (externalMovie) => ({
    ...initialForm,
    title: externalMovie.title,
    synopsis: externalMovie.synopsis ?? "",
    durationMinutes: externalMovie.durationMinutes ?? initialForm.durationMinutes,
    imageUrl: externalMovie.imageUrl ?? "",
    releaseDate: externalMovie.releaseDate ?? "",
});

const NewMovie = ({ onAddMovie }) => {
    const { list: genres } = useEntityList(getAllGenres, "No se pudieron cargar los géneros.");
    const [externalMovie, setExternalMovie] = useState(null);

    const handleSelectExternal = async (externalId) => {
        try {
            setExternalMovie(await getExternalMovie(externalId));
            successToast("Datos cargados desde TMDB: revisalos y elegí el género");
        } catch (error) {
            errorToast(error.message);
        }
    };

    const handleAddMovie = async (movie) => {
        await onAddMovie(movie);
        setExternalMovie(null);
    };

    return (
        <>
            <ExternalMovieSearch onSelect={handleSelectExternal} />
            <EntityForm
                key={externalMovie?.externalId ?? "new"}
                title="Agregar Nueva Película"
                submitLabel="Guardar Película"
                fields={movieFormFields}
                initialValues={externalMovie ? toFormValues(externalMovie) : initialForm}
                optionsSources={{ genres }}
                showMissingFields
                onSubmit={handleAddMovie}
            />
        </>
    );
};

export default NewMovie;
