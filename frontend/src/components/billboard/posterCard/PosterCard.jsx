import { Badge, Card } from "react-bootstrap";
import { ChevronRight, Clock } from "react-bootstrap-icons";
import { Link } from "react-router";
import { formatDuration } from "../../../utils/dates";
import MoviePoster from "../moviePoster/MoviePoster";

const PosterCard = ({ movie, genreName, detailPath }) => (
    <Card as={Link} to={detailPath} className="poster-card h-100 shadow text-decoration-none" data-bs-theme="dark">
        <MoviePoster src={movie.imageUrl} title={movie.title} className="card-img-top" decorative />
        <Card.Body className="p-3">
            <Card.Title as="h2" className="h6 fw-bold">{movie.title}</Card.Title>
            <Card.Text className="d-flex flex-wrap align-items-center gap-2 small text-secondary mb-0">
                {genreName && <Badge bg="warning" text="dark">{genreName}</Badge>}
                <span>
                    <Clock className="me-1" aria-hidden="true" />
                    {formatDuration(movie.durationMinutes)}
                </span>
            </Card.Text>
        </Card.Body>
        <Card.Footer className="bg-transparent border-0 pt-0 text-warning small fw-semibold">
            Ver horarios
            <ChevronRight className="ms-1" aria-hidden="true" />
        </Card.Footer>
    </Card>
);

export default PosterCard;
