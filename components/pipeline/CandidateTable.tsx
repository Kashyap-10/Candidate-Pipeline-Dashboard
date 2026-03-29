'use client';

import { Candidate } from '@/types';
import { cn, formatTimeAgo, getScoreBgColor, getStageColor, generateInitials } from '@/lib/utils';
import { MoreHorizontal, Star, Clock, ChevronUp, ChevronDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface CandidateTableProps {
    candidates: Candidate[];
    onCandidateClick: (candidate: Candidate) => void;
}

type SortKey = 'name' | 'experience' | 'matchScore' | 'lastActivity';

export function CandidateTable({ candidates, onCandidateClick }: CandidateTableProps) {
    const [sortKey, setSortKey] = useState<SortKey>('matchScore');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDir('desc');
        }
    };

    const sorted = [...candidates].sort((a, b) => {
        let diff = 0;
        if (sortKey === 'name') diff = a.name.localeCompare(b.name);
        else if (sortKey === 'experience') diff = a.experience - b.experience;
        else if (sortKey === 'matchScore') diff = a.matchScore - b.matchScore;
        else if (sortKey === 'lastActivity') diff = new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime();
        return sortDir === 'asc' ? diff : -diff;
    });

    const SortIcon = ({ col }: { col: SortKey }) => {
        if (sortKey !== col) return <Minus className="w-3 h-3 text-white/20" />;
        return sortDir === 'asc'
            ? <ChevronUp className="w-3 h-3 text-violet-400" />
            : <ChevronDown className="w-3 h-3 text-violet-400" />;
    };

    const cols: Array<{ key: SortKey | null; label: string }> = [
        { key: 'name', label: 'Candidate' },
        { key: null, label: 'Role / Company' },
        { key: 'experience', label: 'Exp' },
        { key: 'matchScore', label: 'Score' },
        { key: null, label: 'Stage' },
        { key: 'lastActivity', label: 'Activity' },
        { key: null, label: '' },
    ];

    return (
        <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-white/[0.05]">
                            {cols.map(({ key, label }) => (
                                <th
                                    key={label || 'actions'}
                                    onClick={() => key && handleSort(key)}
                                    className={cn(
                                        'px-4 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider',
                                        key && 'cursor-pointer hover:text-white/70 transition-colors'
                                    )}
                                >
                                    <div className="flex items-center gap-1">
                                        {label}
                                        {key && <SortIcon col={key} />}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sorted.map((candidate, idx) => (
                            <motion.tr
                                key={candidate.id}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: idx * 0.03 }}
                                onClick={() => onCandidateClick(candidate)}
                                className="border-b border-white/[0.03] hover:bg-white/[0.03] cursor-pointer group transition-colors"
                            >
                                {/* Candidate Name */}
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                                            {generateInitials(candidate.name)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                                                {candidate.name}
                                            </p>
                                            <p className="text-[11px] text-white/40">{candidate.location}</p>
                                        </div>
                                    </div>
                                </td>

                                {/* Role */}
                                <td className="px-4 py-3.5">
                                    <p className="text-sm text-white/70">{candidate.currentRole}</p>
                                    <p className="text-[11px] text-white/40">{candidate.currentCompany}</p>
                                </td>

                                {/* Experience */}
                                <td className="px-4 py-3.5">
                                    <span className="text-sm font-medium text-white/70">{candidate.experience}y</span>
                                </td>

                                {/* Match Score */}
                                <td className="px-4 py-3.5">
                                    <span className={cn('text-xs px-2 py-0.5 rounded-full border font-semibold flex items-center gap-1 w-fit', getScoreBgColor(candidate.matchScore))}>
                                        <Star className="w-3 h-3" />
                                        {candidate.matchScore}%
                                    </span>
                                </td>

                                {/* Stage */}
                                <td className="px-4 py-3.5">
                                    <span className={cn('text-xs px-2.5 py-1 rounded-full border font-semibold', getStageColor(candidate.status))}>
                                        {candidate.status}
                                    </span>
                                </td>

                                {/* Last Activity */}
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-1.5 text-xs text-white/40">
                                        <Clock className="w-3 h-3" />
                                        {formatTimeAgo(candidate.lastActivity)}
                                    </div>
                                </td>

                                {/* Actions */}
                                <td className="px-4 py-3.5">
                                    <button
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-8 h-8 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white/80 transition-all"
                                    >
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
