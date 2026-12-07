import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Preserve old shared hash URLs while moving the portfolio to clean Vercel routes.
if (window.location.hash.startsWith("#/")) {
  const legacy = window.location.hash.slice(1);
  window.history.replaceState(null, "", `${import.meta.env.BASE_URL.replace(/\/$/, "")}${legacy}`);
}
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
