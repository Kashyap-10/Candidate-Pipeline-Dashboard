'use client';

import { PlaceholderPage } from '@/components/ui/PlaceholderPage';
import { Briefcase } from 'lucide-react';

export default function JobsPage() {
    return (
        <PlaceholderPage
            title="Jobs Management"
            icon={Briefcase}
            description="Manage active job postings, create new requisitions, and view historical hiring data. This module is currently under development."
        />
    );
}
