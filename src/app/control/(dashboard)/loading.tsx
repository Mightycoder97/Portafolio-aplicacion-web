// (dashboard)/loading.tsx
// This file is the default loading state for ALL dashboard pages during navigation.
// Next.js App Router shows this automatically while the page Server Component is loading.

import { TableSkeleton, StatsSkeleton } from './components/Skeletons'

export default function DashboardLoading() {
    return (
        <div className="space-y-5 animate-in fade-in-0 duration-200">
            {/* Page header skeleton */}
            <div className="flex items-center gap-3">
                <div className="h-9 w-9 bg-gray-200 rounded-lg animate-pulse" />
                <div className="space-y-2">
                    <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3.5 w-48 bg-gray-100 rounded animate-pulse" />
                </div>
            </div>

            {/* Table skeleton — covers most modules */}
            <TableSkeleton rows={8} cols={5} />
        </div>
    )
}
