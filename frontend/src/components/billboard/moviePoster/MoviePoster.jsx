import { useState } from "react";
import { Film } from "react-bootstrap-icons";

const MoviePoster = ({ src, title, className = "", decorative = false }) => {
    const [failedSrc, setFailedSrc] = useState(null);
    const altText = `Afiche de ${title}`;

    const handleError = () => setFailedSrc(src);

    if (!src || failedSrc === src) {
        return (
            <div
                className={`movie-poster d-flex flex-column align-items-center justify-content-center gap-2 p-3 bg-dark text-center ${className}`}
                role={decorative ? undefined : "img"}
                aria-label={decorative ? undefined : altText}
                aria-hidden={decorative ? true : undefined}>
                <Film size={40} className="text-secondary" aria-hidden="true" />
                <span className="text-warning fw-bold">{title}</span>
            </div>
        );
    }

    return (
        <img
            className={`movie-poster ${className}`}
            src={src}
            alt={decorative ? "" : altText}
            loading="lazy"
            onError={handleError} />
    );
};

export default MoviePoster;
