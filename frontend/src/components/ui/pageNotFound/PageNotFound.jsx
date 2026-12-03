import { useContext } from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router";
import { homePathFor } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";

const PageNotFound = () => {
    const { user } = useContext(AuthContext);
    const homePath = user ? homePathFor(user.role) : "/cartelera";

    return (
        <Card className="col-md-6 mt-5 mx-auto p-4 shadow text-center" data-bs-theme="dark">
            <Card.Body>
                <h2>¡Oops! La página solicitada no fue encontrada</h2>
                <Button as={Link} to={homePath} variant="warning" className="mt-3">
                    Volver al inicio
                </Button>
            </Card.Body>
        </Card>
    );
};

export default PageNotFound;
