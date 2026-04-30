export default function Badge({ status }) {
    const styles = {
        waiting: 'bg-yellow-100 text-yellow-800',
        in_progress: 'bg-blue-100 text-blue-800',
        done: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
    }
    const labels = {
        waiting: 'Menunggu', in_progress: 'Dipanggil',
        done: 'Selesai', cancelled: 'Dibatalkan',
    }
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] ?? 'bg-gray-100 text-gray-600'}`}>
            {labels[status] ?? status}
        </span>
    )
}
