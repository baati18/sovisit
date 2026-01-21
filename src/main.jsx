import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";
import "./styles/App.css";
import "./styles/components.css";
import "./styles/HomePage.css";
import "./styles/DestinationsPage.css";
import "./styles/ActivitiesPage.css";
import "./styles/AboutPage.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
