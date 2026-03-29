'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Briefcase,
    Users,
    BarChart2,
    Settings,
    Zap,
    ChevronLeft,
    ChevronRight,
    Bell,
    MessageSquare,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/jobs', label: 'Jobs', icon: Briefcase, badge: '12' },
    { href: '/candidates', label: 'Candidates', icon: Users, badge: '142' },
    { href: '/analytics', label: 'Analytics', icon: BarChart2 },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={cn(
                'relative flex flex-col h-screen bg-[#0d0e1a] sidebar-glow border-r border-white/[0.05] transition-all duration-300 ease-in-out z-20',
                collapsed ? 'w-[72px]' : 'w-[260px]'
            )}
        >
            {/* Logo */}
            <div className={cn('flex items-center gap-3 px-4 py-5 border-b border-white/[0.05]', collapsed && 'justify-center px-2')}>
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                    <Zap className="w-5 h-5 text-white" />
                </div>
                {!collapsed && (
                    <div>
                        <span className="text-white font-bold text-lg leading-none tracking-tight">HireFlow</span>
                        <p className="text-[10px] text-white/40 mt-0.5">Recruitment Platform</p>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {!collapsed && (
                    <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-2 mb-3">Main Menu</p>
                )}
                {navItems.map(({ href, label, icon: Icon, badge }) => {
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 group relative',
                                isActive
                                    ? 'bg-violet-600/20 text-violet-300'
                                    : 'text-white/50 hover:text-white/90 hover:bg-white/[0.04]',
                                collapsed && 'justify-center px-2'
                            )}
                        >
                            {isActive && (
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-violet-500 rounded-r-full" />
                            )}
                            <Icon className={cn('w-[18px] h-[18px] flex-shrink-0', isActive ? 'text-violet-400' : 'text-white/40 group-hover:text-white/70')} />
                            {!collapsed && (
                                <>
                                    <span className="flex-1">{label}</span>
                                    {badge && (
                                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/20 text-violet-400 font-semibold">
                                            {badge}
                                        </span>
                                    )}
                                </>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom User */}
            {!collapsed && (
                <div className="mx-3 mb-4 p-3 rounded-xl glass-card flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                        SC
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-white/90 truncate">Sarah Chen</p>
                        <p className="text-[10px] text-white/40 truncate">Hiring Manager</p>
                    </div>
                    <div className="flex gap-1">
                        <button className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors">
                            <Bell className="w-3 h-3 text-white/40" />
                        </button>
                        <button className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors">
                            <MessageSquare className="w-3 h-3 text-white/40" />
                        </button>
                    </div>
                </div>
            )}

            {/* Collapse Toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-[72px] z-30 w-6 h-6 rounded-full bg-[#1a1b2e] border border-white/10 flex items-center justify-center hover:border-violet-500/50 hover:bg-violet-500/10 transition-all duration-200"
            >
                {collapsed ? (
                    <ChevronRight className="w-3 h-3 text-white/50" />
                ) : (
                    <ChevronLeft className="w-3 h-3 text-white/50" />
                )}
            </button>
        </aside>
    );
}
