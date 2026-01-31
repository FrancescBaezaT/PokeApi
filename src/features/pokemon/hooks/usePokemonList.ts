import { useCallback, useEffect, useRef, useState } from "react";
import { getPokemon, listPokemon, type PokemonDetail } from "../api/pokemonApi";

/**
 * Estado del listado:
 * - idle: listo
 * - loading: cargando
 * - error: fallo
 */
type Status = "idle" | "loading" | "error";

/**
 * usePokemonList:
 * - Carga una lista paginada usando limit/offset
 * - Usa "Cargar más" (más simple que infinite scroll para empezar)
 * - Hace 2 pasos:
 *   1) listPokemon -> obtiene nombres/urls
 *   2) getPokemon para cada name -> para tener id, imagen, tipos...
 */
export function usePokemonList() {
    const LIMIT = 20;

    // items = lista de detalles completa que renderiza la UI
    const [items, setItems] = useState<PokemonDetail[]>([]);

    // offset controla la paginación: 0, 20, 40...
    const [offset, setOffset] = useState(0);

    // status/error para estados de UI
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState<string | null>(null);

    // hasMore indica si la API tiene "next" (más páginas)
    const [hasMore, setHasMore] = useState(true);

    /**
     * Cache simple:
     * - Map(name -> PokemonDetail)
     * - Evita pedir el mismo Pokémon repetidas veces
     * - useRef porque:
     *   - no queremos que el cache provoque re-render
     *   - queremos que persista entre renders
     */
    const cacheRef = useRef(new Map<string, PokemonDetail>());

    /**
     * loadNext:
     * - Avanza a la siguiente "página"
     * - Cambiar offset dispara el useEffect que hace fetch
     */
    const loadNext = useCallback(() => {
        setOffset((o) => o + LIMIT);
    }, []);

    /**
     * reset:
     * - Vuelve al estado inicial
     * - Útil si quieres "reintentar" o reiniciar la lista
     */
    const reset = useCallback(() => {
        setItems([]);
        setOffset(0);
        setHasMore(true);
        setStatus("idle");
        setError(null);
    }, []);

    /**
     * useEffect:
     * - Se ejecuta al montar y cada vez que cambia offset
     * - Es el "motor" del listado
     */
    useEffect(() => {
        const ac = new AbortController();

        // Ponemos estado de loading
        setStatus("loading");
        setError(null);

        (async () => {
            try {
                /**
                 * 1) Pedimos página de nombres
                 */
                const page = await listPokemon(LIMIT, offset, ac.signal);

                /**
                 * 2) Convertimos esos nombres en "detalles completos"
                 * Promise.all -> dispara todas las requests y espera a todas
                 */
                const details = await Promise.all(
                    page.results.map(async (r) => {
                        // Si está en cache, lo devolvemos directamente
                        const cached = cacheRef.current.get(r.name);
                        if (cached) return cached;

                        // Si no, pedimos el detalle
                        const d = await getPokemon(r.name, ac.signal);

                        // Guardamos en cache para futuras veces
                        cacheRef.current.set(r.name, d);
                        return d;
                    })
                );

                /**
                 * Actualizamos items:
                 * - Si offset == 0 -> reemplaza (primera página)
                 * - Si offset > 0 -> concatena a lo existente
                 */
                setItems((prev) => (offset === 0 ? details : [...prev, ...details]));

                // Si page.next es null -> no hay más páginas
                setHasMore(Boolean(page.next));

                // Terminamos carga
                setStatus("idle");
            } catch (e) {
                // Si cancelamos el fetch, ignoramos
                if ((e as any)?.name === "AbortError") return;

                // Guardamos error y marcamos status
                setError((e as Error).message);
                setStatus("error");
            }
        })();

        // Cleanup: cancela fetch si desmonta o cambia offset rápido
        return () => ac.abort();
    }, [offset]);

    /**
     * empty:
     * - true cuando no estamos cargando
     * - no hay items
     * - y no hay error
     * (ej: si API devolviera vacío o si reseteas)
     */
    const empty = status !== "loading" && items.length === 0 && !error;

    return { items, status, error, empty, hasMore, loadNext, reset };
}
