'use client';

import { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { JobOverview } from '@/components/job/JobOverview';
import { KanbanBoard } from '@/components/pipeline/KanbanBoard';
import { CandidateTable } from '@/components/pipeline/CandidateTable';
import { SearchFilterBar } from '@/components/filters/SearchFilterBar';
import { CandidateDetailDrawer } from '@/components/candidate/CandidateDetailDrawer';
import { LoadingSkeleton, EmptyState } from '@/components/ui/UIStates';
import { mockCandidates, mockJob } from '@/data/mock';
import { Candidate, FilterState } from '@/types';
import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';

type ViewMode = 'kanban' | 'table';

const defaultFilters: FilterState = {
    search: '',
    stage: 'All',
    experienceMin: 0,
    experienceMax: 20,
    scoreMin: 0,
    scoreMax: 100,
};

export default function DashboardPage() {
    const [viewMode, setViewMode] = useState<ViewMode>('kanban');
    const [filters, setFilters] = useState<FilterState>(defaultFilters);
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Simulate initial data loading
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    const filteredCandidates = useMemo(() => {
        return mockCandidates.filter((c) => {
            const matchSearch =
                !filters.search || c.name.toLowerCase().includes(filters.search.toLowerCase());
            const matchStage = filters.stage === 'All' || c.status === filters.stage;
            const matchExp = c.experience >= filters.experienceMin && c.experience <= filters.experienceMax;
            const matchScore = c.matchScore >= filters.scoreMin && c.matchScore <= filters.scoreMax;
            return matchSearch && matchStage && matchExp && matchScore;
        });
    }, [filters]);

    const hasActiveFilters = JSON.stringify(filters) !== JSON.stringify(defaultFilters);

    return (
        <>
            <Header breadcrumbs={['Jobs', 'Senior Frontend Engineer', 'Pipeline']} />

            <main className="flex-1 overflow-y-auto px-6 py-5">
                {/* Job Overview */}
                <JobOverview job={mockJob} />

                {/* Pipeline Section Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                        <h2 className="text-lg font-bold text-white">Candidate Pipeline</h2>
                        <p className="text-sm text-white/40 mt-0.5">
                            {filteredCandidates.length} of {mockCandidates.length} candidates
                        </p>
                    </div>

                    {/* View Mode Toggle */}
                    <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
                        <button
                            onClick={() => setViewMode('kanban')}
                            className={cn(
                                'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                                viewMode === 'kanban'
                                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                                    : 'text-white/50 hover:text-white/80'
                            )}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            <span className="hidden sm:inline">Kanban</span>
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={cn(
                                'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                                viewMode === 'table'
                                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                                    : 'text-white/50 hover:text-white/80'
                            )}
                        >
                            <List className="w-4 h-4" />
                            <span className="hidden sm:inline">Table</span>
                        </button>
                    </div>
                </div>

                {/* Search & Filters */}
                <SearchFilterBar
                    filters={filters}
                    onChange={setFilters}
                    totalResults={filteredCandidates.length}
                />

                {/* Main Content Area */}
                {isLoading ? (
                    <LoadingSkeleton />
                ) : filteredCandidates.length === 0 ? (
                    <EmptyState
                        type={hasActiveFilters ? 'no-results' : 'empty'}
                        onReset={() => setFilters(defaultFilters)}
                    />
                ) : viewMode === 'kanban' ? (
                    <KanbanBoard candidates={filteredCandidates} onCandidateClick={setSelectedCandidate} />
                ) : (
                    <CandidateTable candidates={filteredCandidates} onCandidateClick={setSelectedCandidate} />
                )}
            </main>

            {/* Candidate Detail Drawer */}
            <CandidateDetailDrawer
                candidate={selectedCandidate}
                onClose={() => setSelectedCandidate(null)}
            />
        </>
    );
}
