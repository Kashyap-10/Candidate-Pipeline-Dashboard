'use client';

import { Stage, Candidate } from '@/types';
import { CandidateCard } from './CandidateCard';
import { cn } from '@/lib/utils';
import { Users } from 'lucide-react';

const STAGES: Array<{ stage: Stage; label: string; colorClass: string; countClass: string }> = [
    { stage: 'Applied', label: 'Applied', colorClass: 'stage-applied', countClass: 'bg-blue-500/20 text-blue-400' },
    { stage: 'Shortlisted', label: 'Shortlisted', colorClass: 'stage-shortlisted', countClass: 'bg-violet-500/20 text-violet-400' },
    { stage: 'Interview', label: 'Interview', colorClass: 'stage-interview', countClass: 'bg-amber-500/20 text-amber-400' },
    { stage: 'Offered', label: 'Offered', colorClass: 'stage-offered', countClass: 'bg-cyan-500/20 text-cyan-400' },
    { stage: 'Hired', label: 'Hired', colorClass: 'stage-hired', countClass: 'bg-emerald-500/20 text-emerald-400' },
];

interface KanbanBoardProps {
    candidates: Candidate[];
    onCandidateClick: (candidate: Candidate) => void;
}

export function KanbanBoard({ candidates, onCandidateClick }: KanbanBoardProps) {
    const grouped = STAGES.reduce<Record<Stage, Candidate[]>>(
        (acc, { stage }) => {
            acc[stage] = candidates.filter((c) => c.status === stage);
            return acc;
        },
        {} as Record<Stage, Candidate[]>
    );

    return (
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
            {STAGES.map(({ stage, label, colorClass, countClass }) => {
                const stageCandidates = grouped[stage] || [];
                return (
                    <div
                        key={stage}
                        className={cn(
                            'flex-shrink-0 w-[280px] glass-card rounded-2xl flex flex-col',
                            colorClass
                        )}
                    >
                        {/* Column Header */}
                        <div className="flex items-center justify-between px-4 py-3.5">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-white/80">{label}</span>
                                <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full', countClass)}>
                                    {stageCandidates.length}
                                </span>
                            </div>
                            <Users className="w-4 h-4 text-white/20" />
                        </div>

                        {/* Cards */}
                        <div className="flex-1 px-3 pb-3 space-y-2.5 overflow-y-auto">
                            {stageCandidates.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/[0.04] flex items-center justify-center">
                                        <Users className="w-5 h-5 text-white/20" />
                                    </div>
                                    <p className="text-xs text-white/30 text-center">No candidates in this stage</p>
                                </div>
                            ) : (
                                stageCandidates.map((candidate, idx) => (
                                    <CandidateCard
                                        key={candidate.id}
                                        candidate={candidate}
                                        onClick={onCandidateClick}
                                        index={idx}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
