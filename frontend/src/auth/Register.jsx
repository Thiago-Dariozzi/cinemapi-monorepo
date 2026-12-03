import { useContext } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { register } from "../api/authApi";
import { AuthContext } from "../components/services/auth/auth.context";
import EntityForm from "../components/ui/entityForm/EntityForm";
import { registerFields } from "./authFields";
import { pathAfterLogin } from "./roles";

const initialForm = { name: "", email: "", password: "", confirmPassword: "" };

const Register = () => {
    const { user, handleUserLogin } = useContext(AuthContext);
    const location = useLocation();

    const handleRegister = async (account) => handleUserLogin(await register(account));

    if (user) return <Navigate to={pathAfterLogin(user.role, location.state?.from)} replace />;

    return (
        <main className="auth-page">
            <div className="auth-page__card">
                <EntityForm
                    title="🎥 CinemAPI - Crear cuenta"
                    submitLabel="Registrarme"
                    submittingLabel="Creando cuenta..."
                    fields={registerFields}
                    initialValues={initialForm}
                    onSubmit={handleRegister}
                />
                <p className="auth-page__footer">
                    ¿Ya tenés cuenta? <Link to="/login" state={location.state}>Ingresá</Link>
                </p>
                <p className="auth-page__footer">
                    <Link to="/cartelera">← Volver a la cartelera</Link>
                </p>
            </div>
        </main>
    );
};

export default Register;
