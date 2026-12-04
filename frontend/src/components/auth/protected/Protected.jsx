import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { homePathFor } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";

const Protected = ({ roles }) => {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to={homePathFor(user.role)} replace />;
    }

    return <Outlet />;
};

export default Protected;
