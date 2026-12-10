import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useLanguage } from '../i18n';
import Section from '../components/Section';

import { getEvents, subscribeToDataChanges } from '../lib/storage';
import { toLocalDateString } from '../../../shared/date';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatFriendly(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

// Event colors are derived from the event TYPE at render time, with the
// class names written as literals here so Tailwind always generates them.
// The stored `color` field holds legacy class strings written by the admin
// app; rendering them directly produced invisible chips on the public site
// whenever the class did not exist in this app's CSS.
const EVENT_TYPE_COLORS = {
  meeting: 'bg-brand',
  exam: 'bg-danger',
  holiday: 'bg-secondary',
  event: 'bg-success',
};

function eventColorClass(event) {
  return EVENT_TYPE_COLORS[event.type] || 'bg-success';
}

function getEventTypeLabel(type) {
  switch (type) {
    case 'meeting': return 'Meeting';
    case 'exam': return 'Examination';
    case 'event': return 'School Event';
    case 'holiday': return 'Holiday';
    default: return type;
  }
}

export default function CalendarPage() {
  const { lang } = useLanguage();
  const todayStr = toLocalDateString();
  const [events, setEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    // Read from the exact same localStorage key your admin uses
    const refresh = () => setEvents(getEvents());
    refresh();
    return subscribeToDataChanges(refresh);
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(toLocalDateString(today));
  };

  const getEventsForDate = (dateStr) => events.filter(event => event.date === dateStr);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const formatDate = (day) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const upcomingEvents = events
    .filter(event => event.date >= todayStr)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  const listEvents = selectedDate ? selectedEvents : upcomingEvents.slice(0, 6);

  const calendarDays = [];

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

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div lang={lang} style={fontStyle}>
        
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="eyebrow-row">
              <div className="eyebrow-rule" />
              <span className="eyebrow">
                School Calendar
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
              Academic Events
            </h1>
            <p className="text-sm text-neutral-500 mt-2">Exams, holidays, meetings, and school events</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Calendar Grid */}
          <div className="xl:col-span-2 card overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200">
              <h2 className="text-lg font-bold text-black">
                {monthNames[month]} {year}
              </h2>
              <div className="flex items-center gap-2">
                <button onClick={goToday} className="btn btn-secondary btn-sm uppercase tracking-wide">
                  Today
                </button>
                <button onClick={prevMonth} className="icon-btn" aria-label="Previous month">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={nextMonth} className="icon-btn" aria-label="Next month">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 border-b border-neutral-200 bg-neutral-50">
              {dayNames.map(day => (
                <div key={day} className="px-2 py-3 text-center text-xs font-semibold text-neutral-500 uppercase">
                  {day}
                </div>
              ))}
            </div>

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
                    className={`calendar-cell ${!cell.isCurrentMonth ? 'is-muted' : ''} ${isSelected ? 'is-selected' : ''}`}
                  >
                    <span className={`
                      inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium
                      ${today ? 'bg-black text-white font-bold' : ''}
                      ${!cell.isCurrentMonth ? 'text-neutral-400' : 'text-black'}
                      ${isSelected && !today ? 'bg-neutral-200 text-black font-bold' : ''}
                    `}>
                      {cell.day}
                    </span>
                    <div className="mt-1 space-y-1">
                      {cellEvents.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          className={`${eventColorClass(event)} text-white text-[10px] px-1.5 py-0.5 rounded truncate font-medium`}
                          title={event.title}
                        >
                          {event.title}
                        </div>
                      ))}
                      {cellEvents.length > 2 && (
                        <span className="text-[10px] text-neutral-600 font-medium">+{cellEvents.length - 2} more</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="card sticky top-28">
              <div className="flex items-start justify-between gap-2 px-5 py-4 border-b border-neutral-200">
                <div>
                  <h3 className="text-base font-bold text-black">
                    {selectedDate ? 'Events on Selected Date' : 'Upcoming Events'}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-0.5">
                    {selectedDate ? formatFriendly(selectedDate) : `${upcomingEvents.length} upcoming event${upcomingEvents.length === 1 ? '' : 's'}`}
                  </p>
                </div>
                {selectedDate && (
                  <button
                    onClick={() => setSelectedDate(null)}
                    className="icon-btn"
                    aria-label="Clear selected date"
                  >
                    <ChevronLeft size={16} />
                  </button>
                )}
              </div>
              <div className="p-5">
                {listEvents.length > 0 ? (
                  <ul className="space-y-3">
                    {listEvents.map(event => (
                      <li key={event.id} className="flex items-start gap-3 p-3 rounded-xl border border-neutral-100 hover:bg-neutral-50 transition-colors">
                        <div className={`h-3 w-3 rounded-full ${eventColorClass(event)} mt-1.5 shrink-0`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-black">{event.title}</p>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="text-xs text-neutral-500">{formatFriendly(event.date)}</span>
                            <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                              event.type === 'meeting' ? 'bg-neutral-200 text-neutral-700' :
                              event.type === 'exam' ? 'bg-red-100 text-red-700' :
                              event.type === 'holiday' ? 'bg-orange-100 text-orange-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {getEventTypeLabel(event.type)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-8">
                    <div className="h-12 w-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-3 text-neutral-400">
                      <CalendarIcon size={20} />
                    </div>
                    <p className="text-sm text-neutral-500">
                      {selectedDate ? 'No events for this date' : 'No upcoming events'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}