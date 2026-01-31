import { useCallback, useEffect, useState } from "react";
import { getPokemon, type PokemonDetail } from "../api/pokemonApi";

/**
 * Status enum simple para representar el estado del fetch:
 * - idle: aún no hemos empezado
 * - loading: cargando
 * - success: tenemos datos
 * - error: fallo
 */
type Status = "idle" | "loading" | "success" | "error";

/**
 * usePokemonDetail:
 * - Se encarga de cargar un Pokémon por name o id.
 * - Devuelve:
 *   - data: PokemonDetail | null
 *   - status: estado del fetch
 *   - error: string|null
 *   - retry: función para reintentar
 */
export function usePokemonDetail(nameOrId?: string) {
    const [data, setData] = useState<PokemonDetail | null>(null);
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState<string | null>(null);

    /**
     * load:
     * - Función que dispara el fetch.
     * - useCallback evita que React la recree en cada render
     *   (importante para useEffect).
     */
    const load = useCallback(() => {
        // Si no hay parámetro, no hacemos fetch.
        if (!nameOrId) return;

        // AbortController permite cancelar el fetch si el componente se desmonta.
        const ac = new AbortController();

        // Preparamos estado inicial de carga.
        setStatus("loading");
        setError(null);

        /**
         * Llamamos a getPokemon:
         * - si va bien -> guardamos data y status success
         * - si falla -> guardamos error y status error
         */
        getPokemon(nameOrId, ac.signal)
            .then((p) => {
                setData(p);
                setStatus("success");
            })
            .catch((e) => {
                // Si el error fue por cancelar, lo ignoramos.
                if ((e as any)?.name === "AbortError") return;

                setError((e as Error).message);
                setStatus("error");
            });

        /**
         * Devolvemos cleanup para que React pueda abortar
         * cuando:
         * - cambie nameOrId
         * - se desmonte la página
         */
        return () => ac.abort();
    }, [nameOrId]);

    /**
     * useEffect:
     * - Ejecuta load() al montar y cuando cambie "load"
     * - "load" cambia cuando cambia nameOrId (por el dependency array del callback)
     */
    useEffect(() => {
        const cleanup = load();
        return cleanup;
    }, [load]);

    // retry simplemente vuelve a ejecutar load
    return { data, status, error, retry: load };
}
