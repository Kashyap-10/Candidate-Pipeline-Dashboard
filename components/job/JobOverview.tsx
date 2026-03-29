import { Job } from '@/types';
import { MapPin, Briefcase, Users, UserCheck, Globe, TrendingUp } from 'lucide-react';

interface JobOverviewProps {
    job: Job;
}

const stats = [
    { label: 'Open Positions', value: (job: Job) => job.openPositions.toString(), icon: Briefcase, color: 'violet' },
    { label: 'Total Applicants', value: (job: Job) => job.totalApplicants.toString(), icon: Users, color: 'blue' },
    { label: 'Hiring Manager', value: (job: Job) => job.hiringManager, icon: UserCheck, color: 'emerald' },
    { label: 'Location', value: (job: Job) => job.location, icon: MapPin, color: 'amber' },
];

const colorMap: Record<string, string> = {
    violet: 'from-violet-500/20 to-violet-600/10 text-violet-400 border-violet-500/20',
    blue: 'from-blue-500/20 to-blue-600/10 text-blue-400 border-blue-500/20',
    emerald: 'from-emerald-500/20 to-emerald-600/10 text-emerald-400 border-emerald-500/20',
    amber: 'from-amber-500/20 to-amber-600/10 text-amber-400 border-amber-500/20',
};

export function JobOverview({ job }: JobOverviewProps) {
    return (
        <div className="glass-card rounded-2xl p-6 mb-6">
            {/* Job Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20 flex-shrink-0">
                        <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">{job.title}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-white/50">{job.department}</span>
                            <span className="text-white/20">•</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                                Active
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-sm text-white/40">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">+12%</span>
                        <span>this week</span>
                    </div>
                    <button className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white btn-glow hover:opacity-90 transition-opacity">
                        View Job Details
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(({ label, value, icon: Icon, color }) => (
                    <div
                        key={label}
                        className={`p-4 rounded-xl bg-gradient-to-br ${colorMap[color]} border card-hover`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-white/50">{label}</p>
                            <Icon className={`w-4 h-4 ${colorMap[color].split(' ')[2]}`} />
                        </div>
                        <p className="text-base font-bold text-white leading-tight">{value(job)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
