export default function EmptyState({ icon: Icon, title, text, actionLabel, onAction }) {
  return (
    <div className="card flex flex-col items-center py-10 text-center">
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Icon size={26} />
        </div>
      )}
      <h3 className="text-lg font-semibold text-paper">{title}</h3>
      {text && <p className="mt-2 max-w-xs text-sm text-muted">{text}</p>}
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className="btn-primary mt-6 !py-2.5 text-sm">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
