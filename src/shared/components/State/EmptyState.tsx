/**
 * Componente para el estado "vacío":
 * - cuando no hay resultados
 * - cuando no hay datos
 */
export function EmptyState({
    title = "Sin datos",
    description,
}: {
    title?: string;
    description?: string;
}) {
    return (
        <div style={{ padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
            <p style={{ marginTop: 0, fontWeight: 700 }}>{title}</p>
            {description && <p style={{ marginBottom: 0 }}>{description}</p>}
        </div>
    );
}
