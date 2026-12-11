import { Bell, Eye, Heart, Sparkles } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";

const notifications = [
  {
    id: 1,
    icon: Heart,
    title: "Ifeoma supported you with ₦2,500",
    text: '"Your last article changed my week."',
    time: "Yesterday",
  },
  {
    id: 2,
    icon: Eye,
    title: "Your page passed 3,000 views",
    text: "Your link is being shared. Keep it in your bio.",
    time: "2 days ago",
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Welcome to doMeSmallThing",
    text: "Finish your profile and share your link to get your first support.",
    time: "Last week",
  },
];

export default function Notifications() {
  return (
    <AppLayout>
      <PageHeader title="Notifications" subtitle="Support, milestones and updates." showBack={false} />

      <section className="space-y-3">
        {notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="You're all caught up"
            text="New support and milestones will show up here."
          />
        ) : (
          notifications.map(({ id, icon: Icon, title, text, time }) => (
            <div key={id} className="card flex gap-4 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
                <p className="mt-1 text-xs text-muted">{time}</p>
              </div>
            </div>
          ))
        )}
      </section>
    </AppLayout>
  );
}
