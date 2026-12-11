import { Bell } from "lucide-react";

import AppLayout from "../components/AppLayout.jsx";

import PageHeader from "../components/PageHeader.jsx";

import EmptyState from "../components/EmptyState.jsx";

export default function Notifications() {
  
  return (
    
    <AppLayout>

      <PageHeader

        title="Notifications"

        subtitle="Support, milestones and updates."

        showBack={false}

      />

      <EmptyState

        icon={Bell}

        title="You're all caught up"

        text="New support and updates will appear here."

      />

    </AppLayout>
    
  );
  
}