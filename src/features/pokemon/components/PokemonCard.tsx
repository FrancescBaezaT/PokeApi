import { Link } from "react-router-dom";
import type { PokemonDetail } from "../api/pokemonApi";

/**
 * PokemonCard:
 * - Recibe un PokemonDetail
 * - Renderiza una tarjeta clicable
 * - Al hacer click navega a /pokemon/{name}
 */
export function PokemonCard({ p }: { p: PokemonDetail }) {
    return (
        <Link
            /**
             * Link a la ruta de detalle.
             * Usamos "name" porque es estable y legible.
             */
            to={`/pokemon/${p.name}`}
            style={{
                display: "block",
                textDecoration: "none",
                color: "inherit",
                border: "1px solid #eee",
                borderRadius: 12,
                padding: 12,
            }}
        >
            {/* Caja cuadrada para la imagen (aspectRatio 1:1) */}
            <div
                style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    borderRadius: 12,
                    border: "1px solid #eee",
                    display: "grid",
                    placeItems: "center",
                    overflow: "hidden",
                    marginBottom: 10,
                }}
            >
                {/**
         * Si hay imagen la mostramos.
         * Si no, texto.
         * loading="lazy" optimiza rendimiento al cargar muchas cards.
         */}
                {p.sprites.front_default ? (
                    <img
                        src={p.sprites.front_default}
                        alt={p.name}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        loading="lazy"
                    />
                ) : (
                    <span style={{ color: "#777" }}>Sin imagen</span>
                )}
            </div>

            {/* Nombre e ID */}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontWeight: 700, textTransform: "capitalize" }}>
                    {p.name}
                </span>
                <span style={{ color: "#666" }}>#{p.id}</span>
            </div>

            {/* Tipos (grass, poison, etc.) */}
            <div style={{ marginTop: 6, color: "#666", fontSize: 14 }}>
                {p.types.map((t) => t.type.name).join(", ")}
            </div>
        </Link>
    );
}
