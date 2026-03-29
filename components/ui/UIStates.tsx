'use client';

import { Search, Inbox } from 'lucide-react';

export function LoadingSkeleton() {
    return (
        <div className="flex gap-4 overflow-x-auto pb-4">
            {Array.from({ length: 5 }).map((_, colIdx) => (
                <div key={colIdx} className="flex-shrink-0 w-[280px] glass-card rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="skeleton h-4 w-24 rounded" />
                        <div className="skeleton h-5 w-8 rounded-full" />
                    </div>
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, cardIdx) => (
                            <div key={cardIdx} className="bg-[#111220] border border-white/[0.05] rounded-xl p-3.5 space-y-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="skeleton w-9 h-9 rounded-full" />
                                    <div className="flex-1 space-y-1.5">
                                        <div className="skeleton h-3 w-28 rounded" />
                                        <div className="skeleton h-2.5 w-20 rounded" />
                                    </div>
                                </div>
                                <div className="skeleton h-2.5 w-36 rounded" />
                                <div className="flex justify-between items-center">
                                    <div className="skeleton h-3 w-14 rounded" />
                                    <div className="skeleton h-5 w-12 rounded-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

interface EmptyStateProps {
    type: 'empty' | 'no-results';
    onReset?: () => void;
}

export function EmptyState({ type, onReset }: EmptyStateProps) {
    const isNoResults = type === 'no-results';
    return (
        <div className="flex flex-col items-center justify-center py-24 gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/10 border border-violet-500/20 flex items-center justify-center">
                {isNoResults ? (
                    <Search className="w-9 h-9 text-violet-400/60" />
                ) : (
                    <Inbox className="w-9 h-9 text-violet-400/60" />
                )}
            </div>
            <div className="text-center max-w-xs">
                <h3 className="text-lg font-bold text-white/80 mb-2">
                    {isNoResults ? 'No results found' : 'No candidates yet'}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                    {isNoResults
                        ? 'Try adjusting your search or filters to find what you\'re looking for.'
                        : 'Candidates will appear here once they apply for this position.'}
                </p>
            </div>
            {isNoResults && onReset && (
                <button
                    onClick={onReset}
                    className="px-5 py-2.5 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-400 text-sm font-semibold hover:bg-violet-600/30 transition-colors"
                >
                    Clear all filters
                </button>
            )}
        </div>
    );
}
