'use client';

import { Candidate, Stage } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Mail, Phone, MapPin, Briefcase, Star, Clock, MessageSquare,
    Calendar, CheckCircle, CircleDot, ArrowRight, ExternalLink, Tag
} from 'lucide-react';
import { cn, formatTimeAgo, getScoreBgColor, generateInitials, getStageColor } from '@/lib/utils';

interface CandidateDetailDrawerProps {
    candidate: Candidate | null;
    onClose: () => void;
}

const PIPELINE_STAGES: Stage[] = ['Applied', 'Shortlisted', 'Interview', 'Offered', 'Hired'];

export function CandidateDetailDrawer({ candidate, onClose }: CandidateDetailDrawerProps) {
    const stageIndex = candidate ? PIPELINE_STAGES.indexOf(candidate.status) : -1;

    return (
        <AnimatePresence>
            {candidate && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                    />

                    {/* Drawer */}
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 320, damping: 35 }}
                        className="fixed top-0 right-0 h-full w-full max-w-[480px] bg-[#0d0e1a] border-l border-white/[0.06] z-50 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between p-6 border-b border-white/[0.06]">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-base font-bold text-white shadow-lg shadow-violet-500/20">
                                    {generateInitials(candidate.name)}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">{candidate.name}</h2>
                                    <p className="text-sm text-white/50 mt-0.5">{candidate.currentRole} @ {candidate.currentCompany}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className={cn('text-xs px-2.5 py-1 rounded-full border font-semibold', getStageColor(candidate.status))}>
                                            {candidate.status}
                                        </span>
                                        <span className={cn('text-xs px-2.5 py-1 rounded-full border font-semibold flex items-center gap-1', getScoreBgColor(candidate.matchScore))}>
                                            <Star className="w-3 h-3" /> {candidate.matchScore}% match
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/20 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Contact Info */}
                            <div className="glass-card rounded-xl p-4 space-y-3">
                                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider">Contact</h3>
                                <div className="space-y-2">
                                    {[
                                        { icon: Mail, value: candidate.email },
                                        { icon: Phone, value: candidate.phone },
                                        { icon: MapPin, value: candidate.location },
                                        { icon: Briefcase, value: `${candidate.experience} years experience` },
                                    ].map(({ icon: Icon, value }) => (
                                        <div key={value} className="flex items-center gap-3">
                                            <Icon className="w-4 h-4 text-white/30 flex-shrink-0" />
                                            <span className="text-sm text-white/70">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pipeline Progress */}
                            <div className="glass-card rounded-xl p-4">
                                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Pipeline Status</h3>
                                <div className="flex items-center gap-1">
                                    {PIPELINE_STAGES.map((stage, idx) => {
                                        const isCompleted = idx < stageIndex;
                                        const isCurrent = idx === stageIndex;
                                        return (
                                            <div key={stage} className="flex-1 flex items-center">
                                                <div className="flex flex-col items-center gap-1.5 flex-1">
                                                    <div className={cn(
                                                        'w-7 h-7 rounded-full flex items-center justify-center transition-all',
                                                        isCompleted ? 'bg-violet-600 text-white' : isCurrent ? 'bg-violet-600/30 border-2 border-violet-500 text-violet-400' : 'bg-white/[0.05] border border-white/[0.08] text-white/20'
                                                    )}>
                                                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : <CircleDot className="w-4 h-4" />}
                                                    </div>
                                                    <span className={cn('text-[9px] font-medium text-center leading-tight', isCurrent ? 'text-violet-400' : isCompleted ? 'text-white/50' : 'text-white/25')}>
                                                        {stage}
                                                    </span>
                                                </div>
                                                {idx < PIPELINE_STAGES.length - 1 && (
                                                    <div className={cn('h-0.5 w-3 mx-0.5 rounded-full transition-all', isCompleted ? 'bg-violet-600' : 'bg-white/[0.06]')} />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                {candidate.interviewStatus && (
                                    <p className="text-xs text-white/50 mt-4 bg-white/[0.03] rounded-lg px-3 py-2 flex items-center gap-2">
                                        <Calendar className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                                        {candidate.interviewStatus}
                                    </p>
                                )}
                            </div>

                            {/* Skills */}
                            <div className="glass-card rounded-xl p-4">
                                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <Tag className="w-3.5 h-3.5" /> Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {candidate.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="text-xs px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="glass-card rounded-xl p-4">
                                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <MessageSquare className="w-3.5 h-3.5" /> Notes
                                </h3>
                                {candidate.notes ? (
                                    <p className="text-sm text-white/60 leading-relaxed">{candidate.notes}</p>
                                ) : (
                                    <p className="text-sm text-white/25 italic">No notes added yet.</p>
                                )}
                                <textarea
                                    placeholder="Add a note..."
                                    rows={3}
                                    className="w-full mt-3 bg-white/[0.04] border border-white/[0.07] rounded-xl px-3 py-2 text-sm text-white/70 placeholder-white/25 outline-none resize-none hover:border-violet-500/30 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                                />
                            </div>

                            {/* Last Activity */}
                            <div className="flex items-center gap-2 text-xs text-white/30">
                                <Clock className="w-3.5 h-3.5" />
                                Last activity: {formatTimeAgo(candidate.lastActivity)}
                            </div>
                        </div>

                        {/* Action Footer */}
                        <div className="p-4 border-t border-white/[0.06] flex gap-3">
                            <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold btn-glow hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Schedule Interview
                            </button>
                            <button className="py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm font-medium text-white/60 hover:text-white/90 hover:border-white/20 transition-all flex items-center gap-2">
                                <ArrowRight className="w-4 h-4" />
                                Move Stage
                            </button>
                            <button className="py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm font-medium text-white/60 hover:text-white/90 hover:border-white/20 transition-all">
                                <ExternalLink className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
