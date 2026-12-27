import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/old-standard-tt/400.css";
import "@fontsource/old-standard-tt/400-italic.css";
import "@fontsource/old-standard-tt/700.css";
import "@fontsource/pirata-one/400.css";
import App from "./App.jsx";
import "./styles/newspaper.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
