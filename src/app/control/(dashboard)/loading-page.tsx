// Dashboard homepage loading — shows stat cards
import { StatsSkeleton, TableSkeleton, SkeletonLine } from './components/Skeletons'

export default function DashboardHomeLoading() {
    return (
        <div className="space-y-6 animate-in fade-in-0 duration-200">
            <div className="space-y-1">
                <SkeletonLine className="h-7 w-48" />
                <SkeletonLine className="h-4 w-64" />
            </div>
            <StatsSkeleton count={4} />
            <div className="grid grid-cols-2 gap-6">
                <TableSkeleton rows={5} cols={3} />
                <TableSkeleton rows={5} cols={3} />
            </div>
        </div>
    )
}
