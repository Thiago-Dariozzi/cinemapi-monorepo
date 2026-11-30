import { Navigate, useParams } from 'react-router';

const LegacyMovieRedirect = () => {
    const { movieId } = useParams();
    return <Navigate to={`/cartelera/${movieId}`} replace />;
};

export default LegacyMovieRedirect;
