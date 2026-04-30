export default function Input({ label, name, error, required, className = '', ...props }) {
    return (
        <div>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <input
                name={name}
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 transition
                    ${error
                        ? 'border-red-400 focus:ring-red-200 bg-red-50'
                        : 'border-gray-300 focus:ring-blue-200'
                    } ${className}`}
                {...props}
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    )
}
