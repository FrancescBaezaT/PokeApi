import { createBrowserRouter } from "react-router-dom";
import { PokemonListPage } from "../pages/PokemonListPage";
import { PokemonDetailPage } from "../pages/PokemonDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { AppLayout } from "./layout/AppLayout";

/**
 * createBrowserRouter crea un "router" basado en el History API del navegador.
 * Esto significa:
 * - URLs limpias: /pokemon/pikachu
 * - Funciona como SPA (Single Page App)
 *
 * Importante en deploy:
 * - Al refrescar en /pokemon/pikachu, el servidor debe devolver index.html
 * - Por eso luego añadimos rewrites/redirects en Vercel/Netlify
 */

export const router = createBrowserRouter([
    {
        /**
         * Este objeto es una "ruta padre".
         * "element" es el componente que siempre estará presente
         * mientras estés dentro de estas rutas hijas.
         */
        element: <AppLayout />,

        /**
         * children son las rutas que se renderizan dentro del <Outlet /> del AppLayout.
         * Outlet = el "hueco" donde se pinta cada página.
         */
        children: [
            {
                // Ruta exacta para el listado
                path: "/",
                element: <PokemonListPage />,
            },
            {
                /**
                 * Ruta con parámetro dinámico:
                 * - /pokemon/1
                 * - /pokemon/pikachu
                 * Lo que vaya tras /pokemon/ se captura en "nameOrId"
                 */
                path: "/pokemon/:nameOrId",
                element: <PokemonDetailPage />,
            },
            {
                // Si no coincide ninguna ruta anterior → 404
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
]);
