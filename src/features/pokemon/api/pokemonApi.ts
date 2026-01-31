import { fetchJson } from "../../../shared/components/lib/http";

/**
 * BASE es la URL base de PokeAPI.
 * La vamos a reutilizar para construir endpoints:
 * - /pokemon?limit=..&offset=..
 * - /pokemon/{nameOrId}
 */
const BASE = "https://pokeapi.co/api/v2";

/**
 * Tipo de respuesta para listar Pokémon.
 * PokeAPI devuelve:
 * - results: array de { name, url }
 * - next/previous: links para paginación
 */
export type PokemonListResponse = {
    results: Array<{ name: string; url: string }>;
    next: string | null;
    previous: string | null;
};

/**
 * Tipo de detalle simplificado.
 * La API real trae MUCHOS campos.
 * Nosotros tipamos solo lo que usamos:
 * - id, name
 * - height, weight
 * - sprites.front_default
 * - types[].type.name
 */
export type PokemonDetail = {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: { front_default: string | null };
    types: Array<{ type: { name: string } }>;
};

/**
 * listPokemon:
 * - Pide una "página" de Pokémon.
 * - limit: cuantos quieres
 * - offset: desde qué posición empezar
 *
 * Ej:
 * - limit=20 offset=0 -> primeros 20
 * - limit=20 offset=20 -> siguientes 20
 */
export function listPokemon(
    limit: number,
    offset: number,
    signal?: AbortSignal
) {
    return fetchJson<PokemonListResponse>(
        `${BASE}/pokemon?limit=${limit}&offset=${offset}`,
        signal
    );
}

/**
 * getPokemon:
 * - Pide detalle de un Pokémon.
 * - nameOrId puede ser:
 *   - "pikachu"
 *   - "1"
 */
export function getPokemon(nameOrId: string, signal?: AbortSignal) {
    return fetchJson<PokemonDetail>(`${BASE}/pokemon/${nameOrId}`, signal);
}