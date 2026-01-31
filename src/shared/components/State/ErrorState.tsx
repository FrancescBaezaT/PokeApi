/**
 * Componente reutilizable para errores.
 * - message: texto del error
 * - onRetry: función opcional para reintentar
 */
export function ErrorState({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: () => void;
}) {
    return (
        <div style={{ padding: 16, border: "1px solid #f3c2c2", borderRadius: 12 }}>
            <p style={{ marginTop: 0, fontWeight: 700 }}>Ha ocurrido un error</p>
            <p style={{ marginBottom: 12 }}>{message}</p>

            {/* Si existe onRetry, mostramos botón */}
            {onRetry && (
                <button onClick={onRetry} style={{ padding: "8px 12px", borderRadius: 8 }}>
                    Reintentar
                </button>
            )}
        </div>
    );
}
