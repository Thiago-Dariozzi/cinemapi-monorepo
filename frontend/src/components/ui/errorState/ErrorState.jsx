import { Alert, Button } from "react-bootstrap";

const ErrorState = ({ message, onRetry }) => (
    <Alert variant="danger" className="text-center my-4" data-bs-theme="dark">
        <p className={onRetry ? "mb-3" : "mb-0"}>{message}</p>
        {onRetry && (
            <Button variant="danger" onClick={onRetry}>
                Reintentar
            </Button>
        )}
    </Alert>
);

export default ErrorState;
