// Reusable skeleton primitives
export function SkeletonLine({ className = '' }: { className?: string }) {
    return <div className={`bg-gray-200 rounded animate-pulse ${className}`} />
}

export function TableSkeleton({ rows = 8, cols = 5 }: { rows?: number; cols?: number }) {
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Search bar + button */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
                <SkeletonLine className="h-9 w-56" />
                <SkeletonLine className="h-9 w-36 rounded-lg" />
            </div>
            <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                        {Array.from({ length: cols }).map((_, i) => (
                            <th key={i} className="px-4 py-3">
                                <SkeletonLine className="h-3 w-20" />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {Array.from({ length: rows }).map((_, rowIdx) => (
                        <tr key={rowIdx}>
                            {Array.from({ length: cols }).map((_, colIdx) => (
                                <td key={colIdx} className="px-4 py-3.5">
                                    <SkeletonLine
                                        className={`h-3.5 ${colIdx === 0 ? 'w-36' : colIdx === cols - 1 ? 'w-16 ml-auto' : 'w-24'}`}
                                    />
                                    {colIdx === 0 && (
                                        <SkeletonLine className="h-2.5 w-24 mt-1.5" />
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="px-4 py-2 border-t border-gray-50">
                <SkeletonLine className="h-3 w-24" />
            </div>
        </div>
    )
}

export function CardsSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="space-y-3">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 px-5 py-4 space-y-2">
                    <div className="flex items-center gap-2">
                        <SkeletonLine className="h-4 w-40" />
                        <SkeletonLine className="h-5 w-16 rounded-full" />
                        <SkeletonLine className="h-5 w-20 rounded-full" />
                    </div>
                    <SkeletonLine className="h-3 w-64" />
                </div>
            ))}
        </div>
    )
}

export function StatsSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div className={`grid grid-cols-${count} gap-4 mb-6`}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
                    <div className="flex justify-between">
                        <SkeletonLine className="h-4 w-24" />
                        <SkeletonLine className="h-8 w-8 rounded-lg" />
                    </div>
                    <SkeletonLine className="h-8 w-20" />
                    <SkeletonLine className="h-3 w-32" />
                </div>
            ))}
        </div>
    )
}
