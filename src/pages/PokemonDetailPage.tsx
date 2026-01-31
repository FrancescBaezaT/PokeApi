import { Link, useParams } from "react-router-dom";
import { usePokemonDetail } from "../features/pokemon/hooks/usePokemonDetail";
import { LoadingState } from "../shared/components/State/LoadingState";
import { ErrorState } from "../shared/components/State/ErrorState";
import { EmptyState } from "../shared/components/State/EmptyState";

/**
 * PokemonDetailPage:
 * - Lee :nameOrId de la URL
 * - Llama al hook usePokemonDetail
 * - Renderiza estados: loading / error / empty / success
 */
export function PokemonDetailPage() {
    /**
     * useParams lee parámetros de ruta.
     * router: "/pokemon/:nameOrId"
     * => aquí obtenemos nameOrId.
     */
    const { nameOrId } = useParams();

    // Hook que hace fetch y nos da estado/datos
    const { data, status, error, retry } = usePokemonDetail(nameOrId);

    return (
        <section>
            <Link to="/">← Volver</Link>

            <h1 style={{ textTransform: "capitalize" }}>Detalle</h1>

            {/* Estado Loading */}
            {status === "loading" && <LoadingState title="Cargando Pokémon..." />}

            {/* Estado Error */}
            {status === "error" && (
                <ErrorState message={error ?? "Error desconocido"} onRetry={retry} />
            )}

            {/* Estado Success pero sin data (raro, pero lo manejamos igualmente) */}
            {status === "success" && !data && (
                <EmptyState
                    title="No encontrado"
                    description="No se pudo cargar el Pokémon."
                />
            )}

            {/* Estado Success con data */}
            {status === "success" && data && (
                <article
                    style={{
                        display: "grid",
                        gridTemplateColumns: "120px 1fr",
                        gap: 16,
                        alignItems: "center",
                        padding: 16,
                        border: "1px solid #eee",
                        borderRadius: 12,
                        marginTop: 12,
                    }}
                >
                    {/* Bloque imagen */}
                    <div
                        style={{
                            width: 120,
                            height: 120,
                            borderRadius: 12,
                            border: "1px solid #eee",
                            display: "grid",
                            placeItems: "center",
                            overflow: "hidden",
                        }}
                    >
                        {data.sprites.front_default ? (
                            <img
                                src={data.sprites.front_default}
                                alt={data.name}
                                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            />
                        ) : (
                            <span style={{ color: "#777" }}>Sin imagen</span>
                        )}
                    </div>

                    {/* Bloque info */}
                    <div>
                        <h2 style={{ margin: 0, textTransform: "capitalize" }}>
                            #{data.id} {data.name}
                        </h2>

                        <p style={{ margin: "8px 0" }}>
                            <b>Tipos:</b> {data.types.map((t) => t.type.name).join(", ")}
                        </p>

                        <p style={{ margin: 0 }}>
                            <b>Altura:</b> {data.height} / <b>Peso:</b> {data.weight}
                        </p>
                    </div>
                </article>
            )}
        </section>
    );
}
