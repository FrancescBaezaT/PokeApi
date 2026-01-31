import { Link } from "react-router-dom";

/**
 * Página simple para rutas desconocidas.
 * Si el usuario escribe una URL que no existe,
 * el router cae en path="*" y muestra esto.
 */

export function NotFoundPage() {
    return (
        <section>
            <h1>404</h1>
            <p>No existe esta página.</p>
            <Link to="/">Volver al inicio</Link>
        </section>
    );
}
