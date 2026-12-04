import { Spinner } from "react-bootstrap";

const LoadingState = ({ message }) => (
    <div className="text-center text-secondary py-5" role="status">
        <Spinner animation="border" variant="warning" className="mb-3" aria-hidden="true" />
        <p className="mb-0">{message}</p>
    </div>
);

export default LoadingState;
