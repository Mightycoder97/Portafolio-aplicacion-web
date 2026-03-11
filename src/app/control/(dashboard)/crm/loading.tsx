// CRM loading — shows the pipeline stats cards + table
import { SkeletonLine, TableSkeleton } from '../components/Skeletons'

export default function CRMLoading() {
    return (
        <div className="space-y-5 animate-in fade-in-0 duration-200">
            <div className="flex items-center gap-3">
                <SkeletonLine className="h-9 w-9 rounded-lg" />
                <div className="space-y-2">
                    <SkeletonLine className="h-5 w-40" />
                    <SkeletonLine className="h-3.5 w-52" />
                </div>
            </div>
            {/* Pipeline stat cards */}
            <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-xl border border-gray-100 p-3 space-y-2 animate-pulse">
                        <div className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-gray-200" />
                            <SkeletonLine className="h-3 w-16" />
                        </div>
                        <SkeletonLine className="h-7 w-8" />
                    </div>
                ))}
            </div>
            <TableSkeleton rows={7} cols={7} />
        </div>
    )
}
