import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/global.css";

// Load settings and apply theme
try {
  const settings = JSON.parse(localStorage.getItem("medintel_settings"));
  if (settings && settings.theme === "Light") {
    document.body.classList.add("light-mode");
  }
} catch (e) {
  console.error(e);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);