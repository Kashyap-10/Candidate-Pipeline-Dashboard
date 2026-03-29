'use client';

import { Header } from '@/components/layout/Header';
import { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
    title: string;
    icon: LucideIcon;
    description: string;
}

export function PlaceholderPage({ title, icon: Icon, description }: PlaceholderPageProps) {
    return (
        <>
            <Header breadcrumbs={[title]} />
            <main className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/10 border border-violet-500/20 flex flex-col items-center justify-center mb-6">
                    <Icon className="w-10 h-10 text-violet-400/60" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
                <p className="text-white/40 text-center max-w-sm leading-relaxed">
                    {description}
                </p>
            </main>
        </>
    );
}
