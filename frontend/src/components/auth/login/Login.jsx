import { useContext } from "react";
import { Alert } from "react-bootstrap";
import { ArrowLeft } from "react-bootstrap-icons";
import { Link, Navigate, useLocation } from "react-router";
import { login } from "../../../api/authApi";
import { loginFields } from "../../../auth/authFields";
import { pathAfterLogin } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";
import EntityForm from "../../ui/entityForm/EntityForm";
import AuthContainer from "../authContainer/AuthContainer";

const initialForm = { email: "", password: "" };

const Login = () => {
    const { user, isSessionExpired, handleUserLogin } = useContext(AuthContext);
    const location = useLocation();

    const handleLogin = async (credentials) => handleUserLogin(await login(credentials));

    if (user) return <Navigate to={pathAfterLogin(user.role, location.state?.from)} replace />;

    return (
        <AuthContainer>
            {isSessionExpired && <Alert variant="danger">Tu sesión venció. Volvé a ingresar.</Alert>}
            {location.state?.notice && <Alert variant="info">{location.state.notice}</Alert>}
            <EntityForm
                title="Ingresar"
                submitLabel="Ingresar"
                submittingLabel="Ingresando..."
                fields={loginFields}
                initialValues={initialForm}
                plain
                onSubmit={handleLogin}
            />
            <p className="text-center text-secondary mt-4 mb-2">
                ¿No tenés cuenta? <Link to="/registro" state={location.state} className="link-warning">Registrate</Link>
            </p>
            <p className="text-center mb-0">
                <Link to="/cartelera" className="link-secondary">
                    <ArrowLeft className="me-1" aria-hidden="true" />
                    Volver a la cartelera
                </Link>
            </p>
        </AuthContainer>
    );
};

export default Login;
