import { useCallback, useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import {
  fetchAdmissionApplications,
  fetchContactMessages,
  updateAdmissionStatus,
  SUBMISSION_STATUSES,
  type AdmissionApplication,
  type ContactMessage,
  type SubmissionStatus,
} from '../lib/inbox';
import {
  ChevronDown,
  ChevronUp,
  Inbox as InboxIcon,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';

type Tab = 'contact' | 'admissions';

const STATUS_LABELS: Record<SubmissionStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  accepted: 'Accepted',
  rejected: 'Rejected',
};

// Literal class strings (same pattern as ManageContentPosts) so Tailwind
// always generates them.
const STATUS_BADGE_CLASSES: Record<SubmissionStatus, string> = {
  new: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  reviewed: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  accepted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

function formatSubmitted(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function Inbox() {
  const [tab, setTab] = useState<Tab>('contact');
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [contactRows, admissionRows] = await Promise.all([
        fetchContactMessages(),
        fetchAdmissionApplications(),
      ]);
      setContacts(contactRows);
      setAdmissions(admissionRows);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load submissions.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleStatusChange = async (id: string, status: SubmissionStatus) => {
    setUpdatingId(id);
    setError(null);
    try {
      await updateAdmissionStatus(id, status);
      setAdmissions((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status } : row)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const newAdmissionCount = admissions.filter((row) => row.status === 'new').length;

  const tabs: { key: Tab; label: string; count: number; newCount?: number }[] = [
    { key: 'contact', label: 'Contact Messages', count: contacts.length },
    { key: 'admissions', label: 'Admission Applications', count: admissions.length, newCount: newAdmissionCount },
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Inbox' }]} />

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Inbox</h1>
          <p className="page-subtitle">Contact form messages and admission applications from the website</p>
        </div>
        <button onClick={() => void load()} disabled={loading} className="btn btn-secondary">
          <RefreshCw size={16} strokeWidth={1.75} className={loading ? 'animate-spin' : ''} />
          REFRESH
        </button>
      </div>

      {error && (
        <div className="alert alert-danger mb-6" role="alert">
          <div>
            <p className="text-sm font-semibold">Could not load submissions</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Submission type">
        {tabs.map((item) => {
          const isActive = tab === item.key;
          return (
            <button
              key={item.key}
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(item.key)}
              className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            >
              {item.label}
              <span
                className={`badge ${isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}
              >
                {item.count}
              </span>
              {item.newCount ? (
                <span className="badge bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                  {item.newCount} new
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center" aria-busy="true">
          <p className="text-sm font-medium text-body">Loading messages…</p>
        </div>
      ) : tab === 'contact' ? (
        contacts.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <InboxIcon size={40} strokeWidth={1.5} />
              <p className="mt-3 text-sm font-medium text-black dark:text-white">No messages yet</p>
              <p className="mt-1 text-xs">Contact form submissions from the website will appear here.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:gap-4">
            {contacts.map((row) => {
              const expanded = expandedIds.has(row.id);
              return (
                <article key={row.id} className="card p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-black dark:text-white">{row.name}</p>
                      <a
                        href={`mailto:${row.email}`}
                        className="mt-0.5 flex items-center gap-1.5 break-all text-xs text-body hover:text-primary"
                      >
                        <Mail size={12} strokeWidth={1.75} className="shrink-0" />
                        {row.email}
                      </a>
                    </div>
                    <span className="text-xs text-body">{formatSubmitted(row.created_at)}</span>
                  </div>

                  {row.subject && (
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-bodydark dark:text-body">{row.subject}</p>
                  )}

                  <p
                    className={`mt-2 whitespace-pre-wrap break-words text-sm text-bodydark dark:text-body ${expanded ? '' : 'line-clamp-3'}`}
                  >
                    {row.message}
                  </p>
                  {row.message.length > 180 && (
                    <button
                      onClick={() => toggleExpanded(row.id)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                      aria-expanded={expanded}
                    >
                      {expanded ? (
                        <>Show less <ChevronUp size={14} strokeWidth={1.75} /></>
                      ) : (
                        <>Show more <ChevronDown size={14} strokeWidth={1.75} /></>
                      )}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )
      ) : admissions.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <InboxIcon size={40} strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium text-black dark:text-white">No applications yet</p>
            <p className="mt-1 text-xs">Admission applications from the website will appear here.</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:gap-4">
          {admissions.map((row) => (
            <article key={row.id} className="card p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-black dark:text-white">{row.student_name}</p>
                  {row.parent_name && (
                    <p className="mt-0.5 text-xs text-body">Parent/guardian: {row.parent_name}</p>
                  )}
                </div>
                <span className="text-xs text-body">{formatSubmitted(row.created_at)}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-body">
                {row.email && (
                  <a href={`mailto:${row.email}`} className="flex items-center gap-1.5 break-all hover:text-primary">
                    <Mail size={12} strokeWidth={1.75} className="shrink-0" />
                    {row.email}
                  </a>
                )}
                {row.phone && (
                  <a href={`tel:${row.phone}`} className="flex items-center gap-1.5 hover:text-primary">
                    <Phone size={12} strokeWidth={1.75} className="shrink-0" />
                    {row.phone}
                  </a>
                )}
                {row.age && <span>Age: {row.age}</span>}
                {row.grade && (
                  <span className="badge bg-primary/10 text-primary">{row.grade}</span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className={`badge ${STATUS_BADGE_CLASSES[row.status]}`}>
                  {STATUS_LABELS[row.status]}
                </span>
                <label className="sr-only" htmlFor={`status-${row.id}`}>
                  Status for {row.student_name}
                </label>
                <select
                  id={`status-${row.id}`}
                  value={row.status}
                  disabled={updatingId === row.id}
                  onChange={(e) => void handleStatusChange(row.id, e.target.value as SubmissionStatus)}
                  className="text-sm min-w-[140px]"
                >
                  {SUBMISSION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
                {updatingId === row.id && <span className="text-xs text-body">Saving…</span>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
