import { useContext } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { login } from "../api/authApi";
import { AuthContext } from "../components/services/auth/auth.context";
import EntityForm from "../components/ui/entityForm/EntityForm";
import { loginFields } from "./authFields";
import { pathAfterLogin } from "./roles";

const initialForm = { email: "", password: "" };

const Login = () => {
    const { user, isSessionExpired, handleUserLogin } = useContext(AuthContext);
    const location = useLocation();

    const handleLogin = async (credentials) => handleUserLogin(await login(credentials));

    if (user) return <Navigate to={pathAfterLogin(user.role, location.state?.from)} replace />;

    return (
        <main className="auth-page">
            <div className="auth-page__card">
                {isSessionExpired && <p className="msg-error">Tu sesión venció. Volvé a ingresar.</p>}
                {location.state?.notice && <p className="msg-info">{location.state.notice}</p>}
                <EntityForm
                    title="🎥 CinemAPI - Ingresar"
                    submitLabel="Ingresar"
                    submittingLabel="Ingresando..."
                    fields={loginFields}
                    initialValues={initialForm}
                    onSubmit={handleLogin}
                />
                <p className="auth-page__footer">
                    ¿No tenés cuenta? <Link to="/registro" state={location.state}>Registrate</Link>
                </p>
                <p className="auth-page__footer">
                    <Link to="/cartelera">← Volver a la cartelera</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;
