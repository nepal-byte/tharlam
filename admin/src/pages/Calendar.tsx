import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchEvents, saveEvent, softDeleteEvent, type AdminEvent } from '../lib/contentDb';
import { toLocalDateString } from '../../../shared/date';
import { Plus, ChevronLeft, ChevronRight, Trash2, Edit3, X, Calendar as CalendarIcon } from 'lucide-react';

type Event = AdminEvent;

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatFriendly(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

// Event colors are derived from the event TYPE at render time, with the
// class names written as literals here so Tailwind always generates them.
// (The stored `color` field holds legacy class strings from older data;
// rendering them directly broke whenever a class was not present in this
// app's CSS — e.g. seed events rendered with invisible chips.)
const EVENT_TYPE_COLORS: Record<string, string> = {
  meeting: 'bg-brand',
  exam: 'bg-danger',
  holiday: 'bg-secondary',
  event: 'bg-success',
};

function eventColorClass(event: Event): string {
  return EVENT_TYPE_COLORS[event.type] ?? 'bg-success';
}

function getEventTypeLabel(type: string) {
  switch (type) {
    case 'meeting': return 'Meeting';
    case 'exam': return 'Examination';
    case 'event': return 'School Event';
    case 'holiday': return 'Holiday';
    default: return type;
  }
}

export default function Calendar() {
  const todayStr = toLocalDateString();
  const appliedQueryRef = useRef<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [searchParams] = useSearchParams();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchEvents()
      .then((e) => { if (mounted) setEvents(e); })
      .catch((err) => console.error('Could not load events:', err));
    return () => {
      mounted = false;
    };
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // When arriving from global search, jump to the matching event.
  useEffect(() => {
    const query = searchParams.get('q');
    if (!query) {
      appliedQueryRef.current = null;
      return;
    }
    // Apply a global-search deep link only once. Without this guard, every
    // later event edit/delete re-runs the jump and yanks the user back.
    if (appliedQueryRef.current === query) return;
    const match = events.find(event => event.title.toLowerCase() === query.toLowerCase());
    if (!match) return;
    const matchDate = new Date(`${match.date}T00:00:00`);
    if (!Number.isNaN(matchDate.getTime())) {
      setCurrentDate(new Date(matchDate.getFullYear(), matchDate.getMonth(), 1));
      setSelectedDate(match.date);
      appliedQueryRef.current = query;
    }
  }, [searchParams, events]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(toLocalDateString(today));
  };

  const getEventsForDate = (dateStr: string) => events.filter(event => event.date === dateStr);

  const formatDate = (day: number) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const upcomingEvents = events
    .filter(event => event.date >= todayStr)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  const listEvents = selectedDate ? selectedEvents : upcomingEvents.slice(0, 6);

  const handleAddEvent = async (eventData: Omit<Event, 'id'>) => {
    try {
      if (editingEvent) {
        await saveEvent(eventData, editingEvent.id);
      } else {
        await saveEvent(eventData);
      }
      setEvents(await fetchEvents());
    } catch (err) {
      console.error('Could not save event:', err);
    }
    setShowAddModal(false);
    setEditingEvent(null);

    const eventDate = new Date(`${eventData.date}T00:00:00`);
    if (!Number.isNaN(eventDate.getTime())) {
      setCurrentDate(new Date(eventDate.getFullYear(), eventDate.getMonth(), 1));
      setSelectedDate(eventData.date);
    }
  };

  const handleDeleteEvent = async () => {
    if (!eventToDelete) return;
    try {
      await softDeleteEvent(eventToDelete.id);
      setEvents(await fetchEvents());
    } catch (err) {
      console.error('Could not delete event:', err);
    }
    setEventToDelete(null);
  };

  // Build calendar grid
  const calendarDays: { day: number; isCurrentMonth: boolean; dateStr: string }[] = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevMonthIdx = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const m = String(prevMonthIdx + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    calendarDays.push({ day, isCurrentMonth: false, dateStr: `${prevYear}-${m}-${d}` });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({ day, isCurrentMonth: true, dateStr: formatDate(day) });
  }

  const remaining = 42 - calendarDays.length;
  for (let day = 1; day <= remaining; day++) {
    const nextM = month === 11 ? 0 : month + 1;
    const nextY = month === 11 ? year + 1 : year;
    const m = String(nextM + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    calendarDays.push({ day, isCurrentMonth: false, dateStr: `${nextY}-${m}-${d}` });
  }

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Calendar' }]} />

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">School Calendar</h1>
          <p className="page-subtitle">Academic events, exams, holidays, and meetings</p>
        </div>
        <button
          onClick={() => {
            setEditingEvent(null);
            setShowAddModal(true);
          }}
          className="btn btn-primary"
        >
          <Plus size={16} strokeWidth={1.75} />
          ADD EVENT
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {/* Calendar Grid */}
        <div className="xl:col-span-2 card overflow-hidden">
          {/* Calendar Header */}
          <div className="card-header">
            <h2 className="text-base sm:text-lg font-bold text-black dark:text-white">
              {monthNames[month]} {year}
            </h2>
            <div className="flex items-center gap-1 sm:gap-2">
              <button onClick={goToday} className="btn btn-secondary btn-sm uppercase tracking-wide">
                TODAY
              </button>
              <button onClick={prevMonth} className="icon-btn" aria-label="Previous month">
                <ChevronLeft size={16} strokeWidth={1.75} />
              </button>
              <button onClick={nextMonth} className="icon-btn" aria-label="Next month">
                <ChevronRight size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-border dark:border-graydark bg-gray/30 dark:bg-boxdark-2/30">
            {dayNames.map(day => (
              <div key={day} className="px-1 sm:px-2 py-2 sm:py-3 text-center text-[10px] sm:text-xs font-semibold text-meta uppercase">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {calendarDays.map((cell, i) => {
              const cellEvents = getEventsForDate(cell.dateStr);
              const isSelected = selectedDate === cell.dateStr;
              const today = isToday(cell.day) && cell.isCurrentMonth;

              return (
                <div
                  key={i}
                  onClick={() => {
                    if (cell.isCurrentMonth) {
                      setSelectedDate(cell.dateStr);
                    } else {
                      const [cellYear, cellMonth] = cell.dateStr.split('-').map(Number);
                      setCurrentDate(new Date(cellYear, cellMonth - 1, 1));
                      setSelectedDate(cell.dateStr);
                    }
                  }}
                  className={`
                    min-h-[60px] sm:min-h-[100px] p-1 sm:p-1.5 border-b border-r border-border dark:border-graydark
                    ${!cell.isCurrentMonth ? 'bg-gray/20 dark:bg-boxdark-2/20 cursor-pointer hover:bg-primary/5 dark:hover:bg-primary/10' : 'cursor-pointer hover:bg-primary/5 dark:hover:bg-primary/10'}
                    ${isSelected ? 'bg-primary/5 dark:bg-primary/10 ring-2 ring-primary ring-inset' : ''}
                  `}
                >
                  <span className={`
                    inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[10px] sm:text-xs font-medium
                    ${today ? 'bg-brand text-white font-bold' : ''}
                    ${!cell.isCurrentMonth ? 'text-bodydark' : 'text-black dark:text-white'}
                    ${isSelected && !today ? 'bg-primary/20 text-primary font-bold' : ''}
                  `}>
                    {cell.day}
                  </span>
                  <div className="mt-0.5 sm:mt-1 space-y-0.5">
                    {cellEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`${eventColorClass(event)} text-white text-[8px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded truncate font-medium`}
                        title={event.title}
                      >
                        {event.title}
                      </div>
                    ))}
                    {cellEvents.length > 2 && (
                      <span className="text-[8px] sm:text-[10px] text-primary font-medium">+{cellEvents.length - 2} more</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar - Events */}
        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          <div className="card">
            <div className="card-header items-start">
              <div>
                <h3 className="text-base font-semibold text-black dark:text-white">
                  {selectedDate ? 'Events on Selected Date' : 'Upcoming Events'}
                </h3>
                <p className="text-sm text-body mt-0.5">
                  {selectedDate ? formatFriendly(selectedDate) : `${upcomingEvents.length} upcoming event${upcomingEvents.length === 1 ? '' : 's'}`}
                </p>
              </div>
              {selectedDate && (
                <button
                  onClick={() => setSelectedDate(null)}
                  className="icon-btn"
                  title="Show all upcoming events"
                  aria-label="Clear selected date"
                >
                  <X size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>
            <div className="p-3 sm:p-5">
              {listEvents.length > 0 ? (
                <ul className="space-y-2 sm:space-y-3">
                  {listEvents.map(event => (
                    <li key={event.id} className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray dark:hover:bg-boxdark-2 transition-colors border border-border dark:border-graydark">
                      <div className={`h-3 w-3 rounded-full ${eventColorClass(event)} mt-1.5 shrink-0`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-black dark:text-white">{event.title}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <span className="text-xs text-body">{formatFriendly(event.date)}</span>
                          <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                            event.type === 'meeting' ? 'bg-primary/10 text-primary' :
                            event.type === 'exam' ? 'bg-danger/10 text-danger' :
                            event.type === 'holiday' ? 'bg-secondary/10 text-secondary' :
                            'bg-success/10 text-success'
                          }`}>
                            {getEventTypeLabel(event.type)}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-3">
                          <button
                            onClick={() => {
                              setEditingEvent(event);
                              setShowAddModal(true);
                            }}
                            className="inline-flex items-center gap-1 text-[10px] font-medium text-primary hover:underline"
                          >
                            <Edit3 size={10} strokeWidth={1.75} /> EDIT
                          </button>
                          <button
                            onClick={() => setEventToDelete(event)}
                            className="inline-flex items-center gap-1 text-[10px] font-medium text-danger hover:underline"
                          >
                            <Trash2 size={10} strokeWidth={1.75} /> DELETE
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-8">
                  <div className="h-12 w-12 rounded-full bg-gray dark:bg-boxdark-2 flex items-center justify-center mx-auto mb-3 text-bodydark">
                    <CalendarIcon size={20} strokeWidth={1.75} />
                  </div>
                  <p className="text-sm text-body">
                    {selectedDate ? 'No events for this date' : 'No upcoming events'}
                  </p>
                  <p className="text-xs text-bodydark mt-1">
                    {selectedDate ? 'Click another date or add a new event' : 'Add an event to get started'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {showAddModal && (
        <AddEventModal
          key={editingEvent ? `edit-${editingEvent.id}` : 'new'}
          event={editingEvent}
          onClose={() => {
            setShowAddModal(false);
            setEditingEvent(null);
          }}
          onSave={handleAddEvent}
          defaultDate={selectedDate || todayStr}
        />
      )}

      <ConfirmDialog
        open={Boolean(eventToDelete)}
        title="Delete this event?"
        message={
          eventToDelete
            ? `"${eventToDelete.title}" scheduled for ${formatFriendly(eventToDelete.date)} will be removed from the calendar.`
            : ''
        }
        confirmLabel="DELETE"
        onConfirm={handleDeleteEvent}
        onCancel={() => setEventToDelete(null)}
      />
    </div>
  );
}

// Add / Edit Event Modal Component
function AddEventModal({ event, onClose, onSave, defaultDate }: {
  event: Event | null;
  onClose: () => void;
  onSave: (data: Omit<Event, 'id'>) => void;
  defaultDate: string;
}) {
  const [title, setTitle] = useState(event?.title || '');
  const [date, setDate] = useState(event?.date || defaultDate);
  const [type, setType] = useState(event?.type || 'event');
  const [error, setError] = useState('');

  const getColorForType = (eventType: string) => {
    switch (eventType) {
      case 'meeting': return 'bg-brand';
      case 'exam': return 'bg-danger';
      case 'holiday': return 'bg-secondary';
      default: return 'bg-success';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      setError('Please fill in all fields.');
      return;
    }
    onSave({
      title: title.trim(),
      date,
      type,
      color: getColorForType(type),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-boxdark shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="card-header">
            <h3 className="text-lg font-bold text-black dark:text-white">
              {event ? 'Edit Event' : 'Add New Event'}
            </h3>
            <button type="button" onClick={onClose} className="icon-btn">
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            {error && (
              <div className="alert alert-danger mb-3">
                {error}
              </div>
            )}
            <div>
              <label className="field-label">Event Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter event title"
                className="w-full text-sm"
              />
            </div>
            <div>
              <label className="field-label">Date *</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm"
              />
            </div>
            <div>
              <label className="field-label">Event Type *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full text-sm"
              >
                <option value="event">School Event</option>
                <option value="meeting">Meeting</option>
                <option value="exam">Examination</option>
                <option value="holiday">Holiday</option>
              </select>
            </div>
          </div>
          <div className="card-footer justify-end">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              CANCEL
            </button>
            <button type="submit" className="btn btn-primary">
              {event ? 'UPDATE EVENT' : 'ADD EVENT'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
