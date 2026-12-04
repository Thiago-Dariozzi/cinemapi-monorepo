import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";
import AuthContextProvider from "./components/services/auth/AuthContextProvider";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <AuthContextProvider>
            <BrowserRouter>
                <App />
                <ToastContainer position="top-right" autoClose={4000} theme="dark" />
            </BrowserRouter>
        </AuthContextProvider>
    </StrictMode>
);
