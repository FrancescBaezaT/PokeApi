

/**
 * fetchJson:
 * - Es un wrapper alrededor de fetch.
 * - Convierte respuesta a JSON.
 * - Si el servidor responde con error (no 2xx), lanza un Error con info.
 *
 * Ventajas:
 * - Centralizas manejo de errores
 * - Reutilizable para cualquier API
 * - Tipado genérico: fetchJson<T> -> devuelve T
 */
export async function fetchJson<T>(
    url: string,
    signal?: AbortSignal
): Promise<T> {
    /**
     * fetch hace una petición HTTP.
     * signal (opcional) permite cancelar la petición (AbortController),
     * útil cuando cambias de página rápido o haces múltiples fetch seguidos.
     */
    const res = await fetch(url, { signal });

    /**
     * res.ok es true si status está en 200-299.
     * Si no, intentamos leer el body como texto para añadir contexto al error.
     */
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
            `HTTP ${res.status} ${res.statusText}${text ? ` - ${text}` : ""}`
        );
    }

    /**
     * res.json() parsea el body como JSON.
     * "as Promise<T>" le dice a TypeScript:
     * "confía en mí: esto tiene forma T"
     */
    return res.json() as Promise<T>;
}
