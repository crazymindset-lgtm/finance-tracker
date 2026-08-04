// ===========================================================
// MAIN ENTRY
// Finance Behavior Dashboard
// ===========================================================

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

/* ==========================================================
   GLOBAL STYLES
   ========================================================== */

import "./index.css";

/* ==========================================================
   RENDER APPLICATION
   ========================================================== */

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);