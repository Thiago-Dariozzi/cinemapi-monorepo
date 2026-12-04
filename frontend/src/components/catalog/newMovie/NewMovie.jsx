import { useState } from "react";
import { getExternalMovie } from "../../../api/movieApi";
import EntityForm from "../../ui/entityForm/EntityForm";
import { errorToast, successToast } from "../../ui/notifications";
import ExternalMovieSearch from "../externalMovieSearch/ExternalMovieSearch";
import { movieFields } from "../movieFields";
import { initialMovieForm } from "./NewMovie.data";

const toFormValues = (externalMovie) => ({
    ...initialMovieForm,
    title: externalMovie.title,
    synopsis: externalMovie.synopsis ?? "",
    durationMinutes: externalMovie.durationMinutes ?? "",
    imageUrl: externalMovie.imageUrl ?? "",
    releaseDate: externalMovie.releaseDate ?? "",
});

const NewMovie = ({ genres, onAddMovie }) => {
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
                title="Agregar nueva película"
                submitLabel="Guardar película"
                fields={movieFields}
                initialValues={externalMovie ? toFormValues(externalMovie) : initialMovieForm}
                optionsSources={{ genres }}
                showMissingFields
                onSubmit={handleAddMovie} />
        </>
    );
};

export default NewMovie;
