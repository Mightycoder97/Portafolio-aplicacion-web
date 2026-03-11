'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/control/Sidebar'
import { Topbar } from '@/components/control/Topbar'

export function DashboardLayoutWrapper({
    children,
    userEmail
}: {
    children: React.ReactNode
    userEmail?: string | null
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen bg-[#F8FAFC] overflow-hidden relative">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity" 
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                <Topbar userEmail={userEmail} onMenuClick={() => setIsSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
