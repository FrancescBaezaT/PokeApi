import { usePokemonList } from "../features/pokemon/hooks/usePokemonList";
import { PokemonGrid } from "../features/pokemon/components/PokemonGrid";
import { LoadingState } from "../shared/components/State/LoadingState";
import { ErrorState } from "../shared/components/State/ErrorState";
import { EmptyState } from "../shared/components/State/EmptyState";

/**
 * PokemonListPage:
 * - Usa usePokemonList para cargar datos paginados
 * - Renderiza estados de UI y el grid
 * - Tiene botón "Cargar más" (paginar)
 */
export function PokemonListPage() {
    /**
     * Traemos todo lo necesario del hook:
     * - items: lista actual
     * - status/error/empty: estados UI
     * - hasMore: si hay más páginas
     * - loadNext: cargar siguiente página
     * - reset: reiniciar (también sirve como retry)
     */
    const { items, status, error, empty, hasMore, loadNext, reset } =
        usePokemonList();

    return (
        <section>
            <h1 style={{ marginTop: 0 }}>Pokémon Catalog</h1>

            {/* Loading inicial: solo cuando aún no hay items */}
            {status === "loading" && items.length === 0 && (
                <LoadingState title="Cargando listado..." />
            )}

            {/* Error: mostramos mensaje y botón de reintentar (reset) */}
            {status === "error" && (
                <ErrorState message={error ?? "Error desconocido"} onRetry={reset} />
            )}

            {/* Empty: sin resultados (no loading y no error) */}
            {empty && (
                <EmptyState
                    title="Sin resultados"
                    description="No hay Pokémon para mostrar."
                />
            )}

            {/* Si hay items, mostramos el grid */}
            {items.length > 0 && <PokemonGrid items={items} />}

            {/* Controles inferiores */}
            <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                {/**
         * hasMore: si quedan páginas
         * disabled: si está cargando (evita doble click)
         */}
                {hasMore && (
                    <button
                        onClick={loadNext}
                        disabled={status === "loading"}
                        style={{ padding: "10px 14px", borderRadius: 10 }}
                    >
                        {status === "loading" ? "Cargando..." : "Cargar más"}
                    </button>
                )}

                {/* Reset siempre disponible */}
                <button
                    onClick={reset}
                    style={{ padding: "10px 14px", borderRadius: 10 }}
                >
                    Reset
                </button>
            </div>
        </section>
    );
}
