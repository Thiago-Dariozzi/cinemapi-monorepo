import { useState } from "react";
import { Button, Card, Form, InputGroup, ListGroup, Spinner } from "react-bootstrap";
import { Film, Search } from "react-bootstrap-icons";
import { searchExternalMovies } from "../../../api/movieApi";
import { errorToast } from "../../ui/notifications";

const TMDB_URL = "https://www.themoviedb.org";

const ExternalMovieSearch = ({ onSelect }) => {
    const [title, setTitle] = useState("");
    const [results, setResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [selectingId, setSelectingId] = useState(null);

    const handleTitleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSearch = async (event) => {
        event.preventDefault();
        setIsSearching(true);
        try {
            setResults(await searchExternalMovies(title));
        } catch (error) {
            setResults(null);
            errorToast(error.message);
        } finally {
            setIsSearching(false);
        }
    };

    const handleSelect = async (externalId) => {
        setSelectingId(externalId);
        try {
            await onSelect(externalId);
            setResults(null);
            setTitle("");
        } finally {
            setSelectingId(null);
        }
    };

    const hasNoResults = results !== null && results.length === 0;

    return (
        <Card className="entity-form mx-auto mb-4 shadow" data-bs-theme="dark">
            <Card.Body className="p-4">
                <Card.Title as="h2" className="h5 text-warning mb-3">Buscar en TMDB para completar el formulario</Card.Title>
                <Form onSubmit={handleSearch}>
                    <Form.Label htmlFor="external-movie-title" className="visually-hidden">Título a buscar</Form.Label>
                    <InputGroup>
                        <Form.Control
                            id="external-movie-title"
                            value={title}
                            placeholder="Título de la película"
                            onChange={handleTitleChange} />
                        <Button type="submit" variant="outline-warning" disabled={isSearching || title.trim() === ""}>
                            {isSearching
                                ? <Spinner as="span" animation="border" size="sm" aria-hidden="true" />
                                : <Search aria-hidden="true" />}
                            <span className="ms-2">Buscar</span>
                        </Button>
                    </InputGroup>
                </Form>

                {hasNoResults && <p className="text-secondary small mt-3 mb-0">No se encontraron películas con ese título.</p>}

                {results?.length > 0 && (
                    <ListGroup className="mt-3">
                        {results.map((movie) => (
                            <ListGroup.Item key={movie.externalId} className="d-flex align-items-center gap-3">
                                {movie.imageUrl
                                    ? <img src={movie.imageUrl} alt={`Póster de ${movie.title}`} className="external-movie__poster rounded" />
                                    : <Film className="external-movie__poster text-secondary" aria-hidden="true" />}
                                <span className="flex-grow-1">
                                    {movie.title}
                                    {movie.releaseDate && <span className="text-secondary ms-2">({movie.releaseDate.slice(0, 4)})</span>}
                                </span>
                                <Button
                                    size="sm"
                                    variant="warning"
                                    disabled={selectingId !== null}
                                    aria-label={`Usar los datos de ${movie.title}`}
                                    onClick={() => handleSelect(movie.externalId)}>
                                    {selectingId === movie.externalId ? "Cargando..." : "Usar"}
                                </Button>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}

                <p className="text-secondary small mt-3 mb-0">
                    Datos e imágenes de <a href={TMDB_URL} target="_blank" rel="noreferrer">TMDB</a>.
                    Este producto usa la API de TMDB, pero TMDB no lo avala ni lo certifica.
                </p>
            </Card.Body>
        </Card>
    );
};

export default ExternalMovieSearch;
