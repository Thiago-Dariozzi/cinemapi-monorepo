import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router";
import Login from "./components/auth/login/Login";
import Register from "./components/auth/register/Register";
import { ROLES, STAFF_ROLES, homePathFor } from "./auth/roles";
import Protected from "./components/auth/protected/Protected";
import AppLayout from "./components/layout/appLayout/AppLayout";
import PublicLayout from "./components/layout/publicLayout/PublicLayout";
import { AuthContext } from "./components/services/auth/auth.context";
import PageNotFound from "./components/ui/pageNotFound/PageNotFound";
import MovieDashboard from "./components/catalog/movieDashboard/MovieDashboard";
import GenreDashboard from "./components/catalog/genreDashboard/GenreDashboard";
import ScreenDashboard from "./components/catalog/screenDashboard/ScreenDashboard";
import UserDashboard from "./components/catalog/userDashboard/UserDashboard";
import FeeDashboard from "./components/catalog/feeDashboard/FeeDashboard";
import BillboardPage from "./components/billboard/billboardPage/BillboardPage";
import MovieDetailPage from "./components/billboard/movieDetailPage/MovieDetailPage";
import SalesPage from "./components/purchases/salesPage/SalesPage";
import ReportsPage from "./components/reports/reportsPage/ReportsPage";
import Profile from "./components/auth/profile/Profile";
import PurchasePage from "./components/purchases/purchasePage/PurchasePage";
import MyPurchases from "./components/purchases/myPurchases/MyPurchases";

const HomeRedirect = () => {
    const { user } = useContext(AuthContext);
    const homePath = user ? homePathFor(user.role) : "/cartelera";

    return <Navigate to={homePath} replace />;
};

const App = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />

            <Route element={<PublicLayout />}>
                <Route path="/cartelera" element={<BillboardPage />} />
                <Route path="/cartelera/:movieId" element={<MovieDetailPage />} />
            </Route>

            <Route element={<Protected roles={STAFF_ROLES} />}>
                <Route path="/admin" element={<AppLayout />}>
                    <Route index element={<Navigate to="peliculas" replace />} />
                    <Route path="peliculas" element={<MovieDashboard />} />
                    <Route path="generos" element={<GenreDashboard />} />
                    <Route path="salas" element={<ScreenDashboard />} />
                    <Route path="ventas" element={<SalesPage />} />
                    <Route path="reportes" element={<ReportsPage />} />
                    <Route path="clientes" element={<UserDashboard key={ROLES.client} role={ROLES.client} />} />
                    <Route element={<Protected roles={[ROLES.superAdmin]} />}>
                        <Route path="administradores" element={<UserDashboard key={ROLES.admin} role={ROLES.admin} />} />
                        <Route path="cargos" element={<FeeDashboard />} />
                    </Route>
                    <Route path="perfil" element={<Profile />} />
                </Route>
            </Route>

            <Route element={<Protected roles={[ROLES.client]} />}>
                <Route path="/panel" element={<PublicLayout />}>
                    <Route index element={<Navigate to="/cartelera" replace />} />
                    <Route path="cartelera" element={<Navigate to="/cartelera" replace />} />
                    <Route path="funciones/:showtimeId/comprar" element={<PurchasePage />} />
                    <Route path="mis-entradas" element={<MyPurchases />} />
                    <Route path="perfil" element={<Profile />} />
                </Route>
            </Route>

            <Route path="/" element={<HomeRedirect />} />
            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
};

export default App;
