export default function Alert({ type = 'success', message, onClose }) {
    if (!message) return null

    const styles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    }

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' }

    return (
        <div className={`border rounded-lg p-4 flex items-start justify-between gap-3 ${styles[type]}`}>
            <span className="text-sm font-medium">{icons[type]} {message}</span>
            {onClose && (
                <button onClick={onClose} className="text-current opacity-60 hover:opacity-100 text-lg leading-none">×</button>
            )}
        </div>
    )
}
