import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatTimeAgo(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays}d ago`;
}

export function getScoreColor(score: number): string {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-amber-400';
    return 'text-red-400';
}

export function getScoreBgColor(score: number): string {
    if (score >= 80) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (score >= 60) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-red-500/10 text-red-400 border-red-500/20';
}

export function getStageColor(stage: string): string {
    const map: Record<string, string> = {
        Applied: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        Shortlisted: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
        Interview: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        Offered: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        Hired: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    };
    return map[stage] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
}

export function generateInitials(name: string): string {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}
