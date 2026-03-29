'use client';

import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { FilterState, Stage } from '@/types';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const STAGES: Array<Stage | 'All'> = ['All', 'Applied', 'Shortlisted', 'Interview', 'Offered', 'Hired'];
const EXPERIENCE_OPTIONS = [
    { label: 'Any Experience', min: 0, max: 20 },
    { label: '0-2 years', min: 0, max: 2 },
    { label: '3-5 years', min: 3, max: 5 },
    { label: '6-8 years', min: 6, max: 8 },
    { label: '9+ years', min: 9, max: 20 },
];

interface SearchFilterBarProps {
    filters: FilterState;
    onChange: (filters: FilterState) => void;
    totalResults: number;
}

export function SearchFilterBar({ filters, onChange, totalResults }: SearchFilterBarProps) {
    const [showFilters, setShowFilters] = useState(false);

    const activeFilterCount = [
        filters.stage !== 'All',
        filters.experienceMin > 0 || filters.experienceMax < 20,
        filters.scoreMin > 0 || filters.scoreMax < 100,
    ].filter(Boolean).length;

    const resetFilters = () => {
        onChange({
            ...filters,
            stage: 'All',
            experienceMin: 0,
            experienceMax: 20,
            scoreMin: 0,
            scoreMax: 100,
        });
    };

    return (
        <div className="mb-6 space-y-3">
            {/* Search Row */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search Input */}
                <div className="flex-1 min-w-[220px] flex items-center gap-2.5 bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-2.5 group hover:border-violet-500/30 transition-all input-ring">
                    <Search className="w-4 h-4 text-white/30 group-hover:text-violet-400 transition-colors flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="Search candidates..."
                        value={filters.search}
                        onChange={(e) => onChange({ ...filters, search: e.target.value })}
                        className="bg-transparent text-sm text-white/80 placeholder-white/30 outline-none flex-1"
                    />
                    {filters.search && (
                        <button
                            onClick={() => onChange({ ...filters, search: '' })}
                            className="text-white/30 hover:text-white/60 transition-colors"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>

                {/* Stage Quick Filters */}
                <div className="hidden lg:flex items-center gap-1.5">
                    {STAGES.map((stage) => (
                        <button
                            key={stage}
                            onClick={() => onChange({ ...filters, stage })}
                            className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
                                filters.stage === stage
                                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                                    : 'text-white/50 hover:text-white/80 hover:bg-white/[0.05]'
                            )}
                        >
                            {stage}
                        </button>
                    ))}
                </div>

                {/* Advanced Filter Toggle */}
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={cn(
                        'flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                        showFilters || activeFilterCount > 0
                            ? 'bg-violet-600/20 border-violet-500/40 text-violet-400'
                            : 'border-white/[0.07] text-white/50 hover:border-violet-500/30 hover:text-white/70 bg-white/[0.03]'
                    )}
                >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center -mr-1">
                            {activeFilterCount}
                        </span>
                    )}
                    <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', showFilters && 'rotate-180')} />
                </button>

                {/* Results Count */}
                <span className="text-sm text-white/40 ml-auto">
                    <span className="text-white/80 font-semibold">{totalResults}</span> candidates
                </span>
            </div>

            {/* Advanced Filters Panel */}
            {showFilters && (
                <div className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-4">
                    {/* Stage (mobile) */}
                    <div className="flex flex-col gap-1.5 lg:hidden">
                        <label className="text-xs font-medium text-white/40">Stage</label>
                        <select
                            value={filters.stage}
                            onChange={(e) => onChange({ ...filters, stage: e.target.value as Stage | 'All' })}
                            className="bg-white/[0.06] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white/80 outline-none"
                        >
                            {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    {/* Experience Filter */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-white/40">Experience</label>
                        <select
                            value={`${filters.experienceMin}-${filters.experienceMax}`}
                            onChange={(e) => {
                                const opt = EXPERIENCE_OPTIONS.find(
                                    (o) => `${o.min}-${o.max}` === e.target.value
                                );
                                if (opt) onChange({ ...filters, experienceMin: opt.min, experienceMax: opt.max });
                            }}
                            className="bg-white/[0.06] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white/80 outline-none hover:border-violet-500/30 transition-colors"
                        >
                            {EXPERIENCE_OPTIONS.map((opt) => (
                                <option key={opt.label} value={`${opt.min}-${opt.max}`}>{opt.label}</option>
                            ))}
                        </select>
                    </div>

                    {/* Score Range */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-white/40">
                            Match Score: <span className="text-violet-400">{filters.scoreMin}% – {filters.scoreMax}%</span>
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="range"
                                min={0}
                                max={100}
                                step={5}
                                value={filters.scoreMin}
                                onChange={(e) => onChange({ ...filters, scoreMin: Number(e.target.value) })}
                                className="w-24 accent-violet-500"
                            />
                            <span className="text-xs text-white/40">to</span>
                            <input
                                type="range"
                                min={0}
                                max={100}
                                step={5}
                                value={filters.scoreMax}
                                onChange={(e) => onChange({ ...filters, scoreMax: Number(e.target.value) })}
                                className="w-24 accent-violet-500"
                            />
                        </div>
                    </div>

                    {activeFilterCount > 0 && (
                        <button
                            onClick={resetFilters}
                            className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors mt-auto"
                        >
                            <X className="w-3 h-3" />
                            Reset filters
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
