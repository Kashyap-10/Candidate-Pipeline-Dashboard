'use client';

import { Candidate } from '@/types';
import { cn, formatTimeAgo, getScoreBgColor, generateInitials } from '@/lib/utils';
import { MoreHorizontal, Clock, Building2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface CandidateCardProps {
    candidate: Candidate;
    onClick: (candidate: Candidate) => void;
    index: number;
}

export function CandidateCard({ candidate, onClick, index }: CandidateCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.05 }}
            onClick={() => onClick(candidate)}
            className="bg-[#111220] border border-white/[0.06] rounded-xl p-3.5 cursor-pointer card-hover group"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                        {generateInitials(candidate.name)}
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate group-hover:text-violet-300 transition-colors">
                            {candidate.name}
                        </p>
                        <div className="flex items-center gap-1 mt-0.5">
                            <Building2 className="w-3 h-3 text-white/30" />
                            <p className="text-[11px] text-white/45 truncate">{candidate.currentCompany}</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={(e) => e.stopPropagation()}
                    className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/30 hover:text-white/70 transition-colors flex-shrink-0"
                >
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            {/* Role */}
            <p className="text-[11px] text-white/50 mb-3 truncate">{candidate.currentRole}</p>

            {/* Stats row */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-white/40">{candidate.experience}y exp</span>
                </div>
                <div className={cn('flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold', getScoreBgColor(candidate.matchScore))}>
                    <Star className="w-3 h-3" />
                    {candidate.matchScore}%
                </div>
            </div>

            {/* Last Activity */}
            <div className="flex items-center gap-1 mt-2.5 pt-2.5 border-t border-white/[0.05]">
                <Clock className="w-3 h-3 text-white/25" />
                <span className="text-[10px] text-white/35">{formatTimeAgo(candidate.lastActivity)}</span>
            </div>
        </motion.div>
    );
}
