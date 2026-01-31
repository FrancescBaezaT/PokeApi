import type { PokemonDetail } from "../api/pokemonApi";
import { PokemonCard } from "./PokemonCard";

/**
 * PokemonGrid:
 * - Recibe un array de PokemonDetail
 * - Los pinta en un grid responsive
 *
 * repeat(auto-fill, minmax(180px, 1fr)) significa:
 * - crea tantas columnas como quepan
 * - cada columna mínimo 180px
 * - si sobra espacio, se reparten (1fr)
 */
export function PokemonGrid({ items }: { items: PokemonDetail[] }) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: 12,
            }}
        >
            {/**
       * map -> crea una card por pokemon
       * key -> importante para que React gestione la lista eficientemente
       */}
            {items.map((p) => (
                <PokemonCard key={p.id} p={p} />
            ))}
        </div>
    );
}
