'use client';

import { PlaceholderPage } from '@/components/ui/PlaceholderPage';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
    return (
        <PlaceholderPage
            title="Workspace Settings"
            icon={Settings}
            description="Configure your hiring pipeline stages, manage team permissions, and customize assessment templates. This module is currently under development."
        />
    );
}
