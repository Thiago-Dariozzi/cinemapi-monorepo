import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        // Without React.lazy (ADR-0018) the whole app is one chunk of about 600 kB.
        chunkSizeWarningLimit: 700,
    },
    test: {
        environment: "jsdom",
        setupFiles: "./src/test/setup.js",
        include: ["src/**/*.test.{js,jsx}"],
        env: { VITE_API_URL: "http://api.test" },
    },
});
