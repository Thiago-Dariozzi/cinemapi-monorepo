import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../components/services/auth/auth.context";
import { homePathFor } from "./roles";

const ProtectedRoute = ({ children, roles }) => {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to={homePathFor(user.role)} replace />;
    }

    return children;
};

export default ProtectedRoute;
