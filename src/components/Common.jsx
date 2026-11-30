import React from 'react';
import { ArrowRight, BookOpen, Check, Clock3, Copy, Sparkles } from 'lucide-react';

export function DemoBadge() {
  return (
    <span className="demo-badge">
      <span className="demo-dot" />
      Demo mode
    </span>
  );
}

export function PageHeading({ eyebrow, title, description, children }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function ToolHeader({ icon: Icon, title, description }) {
  return (
    <div className="tool-header">
      <div className="tool-icon"><Icon size={20} /></div>
      <div><h2>{title}</h2><p>{description}</p></div>
    </div>
  );
}

export function LoadingButton({ loading, children, ...props }) {
  return (
    <button className="button button-primary" disabled={loading || props.disabled} {...props}>
      {loading ? <><span className="spinner" /> Working...</> : <>{children}<ArrowRight size={16} /></>}
    </button>
  );
}

export function CopyButton({ text, copied, onCopy }) {
  return (
    <button
      type="button"
      className="button button-secondary button-small"
      onClick={() => onCopy(text)}
      aria-label={copied ? 'Copied to clipboard' : 'Copy content'}
    >
      {copied ? <Check size={15} /> : <Copy size={15} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function EmptyState({ icon: Icon = BookOpen, title, children }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon size={24} /></div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function ActivityList({ activities }) {
  const iconFor = (type) => type === 'Quiz' ? Check : type === 'Viva' ? Clock3 : type === 'Notes' ? BookOpen : Sparkles;
  return (
    <div className="activity-list">
      {activities.map((activity) => {
        const Icon = iconFor(activity.type);
        return (
          <div className="activity-row" key={activity.id}>
            <span className={`activity-icon activity-${activity.type.toLowerCase()}`}><Icon size={16} /></span>
            <div className="activity-copy"><strong>{activity.title}</strong><span>{activity.type} · {activity.time}</span></div>
            {activity.score && <span className="activity-score">{activity.score}</span>}
          </div>
        );
      })}
      {!activities.length && <p className="muted small">Your recent study activity will appear here.</p>}
    </div>
  );
}
