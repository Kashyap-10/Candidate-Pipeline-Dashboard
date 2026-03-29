'use client';

import { Bell, Search, ChevronRight, Home, Plus } from 'lucide-react';

interface HeaderProps {
    breadcrumbs?: string[];
}

export function Header({ breadcrumbs = ['Jobs', 'Senior Frontend Engineer'] }: HeaderProps) {
    return (
        <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-3.5 bg-[#0a0b14]/90 backdrop-blur-xl border-b border-white/[0.05]">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-white/30" />
                {breadcrumbs.map((crumb, idx) => (
                    <div key={crumb} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-white/20" />
                        <span
                            className={
                                idx === breadcrumbs.length - 1
                                    ? 'text-sm font-semibold text-white/90'
                                    : 'text-sm text-white/40 hover:text-white/70 cursor-pointer transition-colors'
                            }
                        >
                            {crumb}
                        </span>
                    </div>
                ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
                {/* Global Search */}
                <div className="hidden md:flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-2 w-52 group hover:border-violet-500/30 transition-colors">
                    <Search className="w-4 h-4 text-white/30 group-hover:text-violet-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent text-sm text-white/70 placeholder-white/30 outline-none w-full"
                    />
                    <kbd className="hidden lg:inline-block text-[10px] text-white/20 bg-white/[0.05] border border-white/[0.08] rounded px-1 py-0.5">
                        ⌘K
                    </kbd>
                </div>

                {/* Notification Bell */}
                <button className="relative w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-200">
                    <Bell className="w-4 h-4 text-white/50" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0a0b14] text-[9px] font-bold text-white flex items-center justify-center">
                        3
                    </span>
                </button>

                {/* New Job Button */}
                <button className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-xl btn-glow hover:opacity-90 transition-opacity">
                    <Plus className="w-4 h-4" />
                    <span>Post Job</span>
                </button>
            </div>
        </header>
    );
}
