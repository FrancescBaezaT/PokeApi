import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router";
import "./styles/globals.css";

/**
 * Este archivo es el punto de entrada de PokeApi.
 *
 * - Busca el div con id="root" en index.html
 * - Monta (renderiza) React dentro de ese div
 * - Envuelve la app con RouterProvider para habilitar navegación (React Router)
 * - Carga CSS global
 */

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
