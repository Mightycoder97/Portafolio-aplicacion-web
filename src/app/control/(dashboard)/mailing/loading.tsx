// Mailing loading — 2-column layout with editor and stats panel
import { SkeletonLine } from '../components/Skeletons'

export default function MailingLoading() {
    return (
        <div className="space-y-5 animate-in fade-in-0 duration-200">
            <div className="flex items-center gap-3">
                <SkeletonLine className="h-9 w-9 rounded-lg" />
                <div className="space-y-2">
                    <SkeletonLine className="h-5 w-36" />
                    <SkeletonLine className="h-3.5 w-52" />
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Campaign editor skeleton */}
                <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
                    <SkeletonLine className="h-5 w-44" />
                    <div className="space-y-1.5">
                        <SkeletonLine className="h-3.5 w-20" />
                        <SkeletonLine className="h-9 w-full rounded-lg" />
                    </div>
                    <div className="space-y-1.5">
                        <SkeletonLine className="h-3.5 w-14" />
                        <SkeletonLine className="h-9 w-full rounded-lg" />
                    </div>
                    <div className="space-y-1.5">
                        <SkeletonLine className="h-3.5 w-32" />
                        <SkeletonLine className="h-40 w-full rounded-lg" />
                    </div>
                    <SkeletonLine className="h-10 w-full rounded-lg" />
                </div>
                {/* Subscribers panel skeleton */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-3">
                        <SkeletonLine className="h-5 w-32" />
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <SkeletonLine className="h-3.5 w-36" />
                                    <SkeletonLine className="h-3 w-28" />
                                </div>
                                <SkeletonLine className="h-5 w-14 rounded-full" />
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center space-y-2">
                            <SkeletonLine className="h-8 w-12 mx-auto" />
                            <SkeletonLine className="h-3 w-14 mx-auto" />
                        </div>
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center space-y-2">
                            <SkeletonLine className="h-8 w-12 mx-auto" />
                            <SkeletonLine className="h-3 w-20 mx-auto" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
