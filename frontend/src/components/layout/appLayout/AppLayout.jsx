import { Outlet } from "react-router";
import Sidebar from "../sidebar/Sidebar";

const AppLayout = () => {
    return (
        <div className="d-flex flex-column flex-md-row min-vh-100">
            <Sidebar />
            <main className="flex-grow-1 overflow-auto p-3 p-md-4">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;
