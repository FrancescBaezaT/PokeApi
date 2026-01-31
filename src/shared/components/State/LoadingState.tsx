/**
 * Componente simple para mostrar estado "cargando".
 * Reutilizable en cualquier página.
 */
export function LoadingState({ title = "Cargando..." }: { title?: string }) {
    return (
        <div style={{ padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{title}</p>
        </div>
    );
}
