import { Outlet, Link, NavLink } from "react-router-dom";

/**
 * AppLayout es un layout común.
 * ¿Qué significa?
 * - Contiene cosas "fijas" (header, navegación, etc.)
 * - Y un área donde se renderiza la página actual (Outlet)
 */

export function AppLayout() {
    return (
        <div style={{ minHeight: "100vh" }}>
            {/**
       * HEADER
       * Aquí va la barra superior: logo/nombre + navegación.
       */}
            <header
                style={{
                    borderBottom: "1px solid #e5e5e5",
                    padding: "12px 16px",
                }}
            >
                {/* Contenedor centrado */}
                <div
                    style={{
                        maxWidth: 1100,
                        margin: "0 auto",
                        display: "flex",
                        gap: 12,
                        alignItems: "center",
                    }}
                >
                    {/**
           * Link de React Router:
           * - Navega sin recargar la página (SPA)
           * - Mantiene estado si lo tuvieras
           */}
                    <Link
                        to="/"
                        style={{
                            fontWeight: 700,
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        react-api-catalog
                    </Link>

                    {/* Menú a la derecha */}
                    <nav style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
                        {/**
             * NavLink es como Link, pero te dice si está "activo"
             * (si coincide con la ruta actual).
             * Aquí lo usamos para cambiar el estilo visual.
             */}
                        <NavLink
                            to="/"
                            style={({ isActive }) => ({
                                textDecoration: "none",
                                color: isActive ? "black" : "#555",
                                fontWeight: isActive ? 600 : 400,
                            })}
                        >
                            Pokédex
                        </NavLink>
                    </nav>
                </div>
            </header>

            {/**
       * MAIN
       * Aquí renderizamos la página actual con <Outlet />.
       * Outlet = lo que venga de router children.
       */}
            <main style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
                <Outlet />
            </main>
        </div>
    );
}
