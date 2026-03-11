// Cobranza loading — shows cards layout (not table)
import { SkeletonLine, CardsSkeleton } from '../components/Skeletons'

export default function CobranzaLoading() {
    return (
        <div className="space-y-5 animate-in fade-in-0 duration-200">
            <div className="flex items-center gap-3">
                <SkeletonLine className="h-9 w-9 rounded-lg" />
                <div className="space-y-2">
                    <SkeletonLine className="h-5 w-44" />
                    <SkeletonLine className="h-3.5 w-56" />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <SkeletonLine className="h-9 w-56" />
                <SkeletonLine className="h-9 w-36 rounded-lg" />
            </div>
            <CardsSkeleton count={7} />
        </div>
    )
}
