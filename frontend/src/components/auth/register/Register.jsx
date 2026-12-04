import { useContext } from "react";
import { ArrowLeft } from "react-bootstrap-icons";
import { Link, Navigate, useLocation } from "react-router";
import { register } from "../../../api/authApi";
import { registerFields } from "../../../auth/authFields";
import { pathAfterLogin } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";
import EntityForm from "../../ui/entityForm/EntityForm";
import AuthContainer from "../authContainer/AuthContainer";

const initialForm = { name: "", email: "", password: "", confirmPassword: "" };

const Register = () => {
    const { user, handleUserLogin } = useContext(AuthContext);
    const location = useLocation();

    const handleRegister = async (account) => handleUserLogin(await register(account));

    if (user) return <Navigate to={pathAfterLogin(user.role, location.state?.from)} replace />;

    return (
        <AuthContainer>
            <EntityForm
                title="Crear cuenta"
                submitLabel="Registrarme"
                submittingLabel="Creando cuenta..."
                fields={registerFields}
                initialValues={initialForm}
                plain
                onSubmit={handleRegister}
            />
            <p className="text-center text-secondary mt-4 mb-2">
                ¿Ya tenés cuenta? <Link to="/login" state={location.state} className="link-warning">Ingresá</Link>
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

export default Register;
