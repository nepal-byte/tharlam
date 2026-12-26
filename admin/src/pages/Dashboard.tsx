import { lazy, Suspense, useState, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { fetchStudents, fetchPosts, fetchEvents, useSchoolSettings } from '../lib/contentDb';
import { classList } from '../lib/content';
import { toLocalDateString } from '../../../shared/date';
// ApexCharts (~900 kB) loads lazily so the Dashboard chunk stays small;
// it only downloads when the chart actually renders.
const ReactApexChart = lazy(() => import('react-apexcharts'));
import type { ApexOptions } from 'apexcharts';
import { Link } from 'react-router-dom';
import {
  Users,
  FileText,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';

import { useTheme } from '../theme';


const classGroups: Record<string, string[]> = {
  all: classList,
  primary: ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5'],
  lower: ['6', '7', '8'],
  secondary: ['9', '10'],
};

const groupLabels: Record<string, string> = {
  all: 'All Classes',
  primary: 'Primary (Nursery–5)',
  lower: 'Lower Secondary (6–8)',
  secondary: 'Secondary (9–10)',
};

export default function Dashboard() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [students, setStudents] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [group, setGroup] = useState('all');
  const { theme } = useTheme();
  const settings = useSchoolSettings();

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchStudents(), fetchPosts(), fetchEvents()])
      .then(([s, p, e]) => {
        if (!mounted) return;
        setStudents(s);
        setPosts(p);
        setEvents(e);
        setIsLoaded(true);
      })
      .catch(() => {
        if (mounted) setIsLoaded(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const stats = [
    {
      title: 'Total Students',
      value: students.length,
      icon: <Users size={22} strokeWidth={1.75} />,
      bg: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
      to: '/students',
    },
    {
      title: 'Total Posts',
      value: posts.length,
      icon: <FileText size={22} strokeWidth={1.75} />,
      bg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      to: '/posts',
    },
    {
      title: 'Total Events',
      value: events.length,
      icon: <Calendar size={22} strokeWidth={1.75} />,
      bg: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      to: '/calendar',
    },
    {
      title: 'Classes',
      value: new Set(students.map(s => s.class)).size,
      icon: <Users size={22} strokeWidth={1.75} />,
      bg: 'bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-200',
      to: '/students',
    },
  ];

  const enrollment = classList
    .map(className => ({
      class: className,
      students: students.filter(student => student.class === className).length,
    }))
    .filter(item => item.students > 0);

  const groupClasses = new Set(classGroups[group]);
  const chartEnrollment = enrollment.filter(item => groupClasses.has(item.class));
  const chartTotal = chartEnrollment.reduce((sum, item) => sum + item.students, 0);

  const enrollmentChartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      fontFamily: 'Inter, sans-serif',
      toolbar: { show: false },
      foreColor: theme === 'dark' ? '#94a3b8' : '#64748b',
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '55%',
        distributed: true,
      },
    },
    // Grayscale ramp, alternating dark/light so distributed bars stay
    // distinguishable from their neighbours without brand colors.
    // Dark ramp avoids near-black shades that vanish on dark cards.
    colors: theme === 'dark'
      ? ['#e5e5e5', '#737373', '#fafafa', '#8a8a8a', '#d4d4d4', '#a3a3a3', '#f5f5f5', '#737373', '#e5e5e5', '#8a8a8a', '#fafafa', '#a3a3a3', '#d4d4d4']
      : ['#171717', '#a3a3a3', '#404040', '#d4d4d4', '#0a0a0a', '#737373', '#262626', '#bfbfbf', '#525252', '#e5e5e5', '#171717', '#8a8a8a', '#404040'],
    dataLabels: { enabled: false },
    xaxis: {
      categories: chartEnrollment.map(e => e.class),
      axisBorder: { show: false, color: theme === 'dark' ? '#334155' : '#e2e8f0' },
      axisTicks: { show: false, color: theme === 'dark' ? '#334155' : '#e2e8f0' },
      labels: {
        style: {
          fontSize: '11px',
          colors: theme === 'dark' ? '#94a3b8' : '#64748b'
        }
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: '11px',
          colors: theme === 'dark' ? '#94a3b8' : '#64748b'
        }
      },
    },
    grid: {
      borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
      strokeDashArray: 3,
    },
    legend: { show: false },
    tooltip: {
      theme: theme === 'dark' ? 'dark' : 'light',
      y: { formatter: (val: number) => `${val} students` },
    },
  };

  const todayStr = toLocalDateString();
  const latestPosts = posts
    .filter(p => p.status === 'Published')
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 4);
  const upcomingEvents = events
    .filter(e => e.date >= todayStr)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);
  const fallbackEvents = events
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);
  const displayedEvents = upcomingEvents.length > 0 ? upcomingEvents : fallbackEvents;

  return (
    <div className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Breadcrumb items={[{ label: 'Dashboard' }]} />

      <div className="mb-6">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Overview of {settings.schoolName}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {stats.map((stat) => (
          <Link
            key={stat.title}
            to={stat.to}
            className="card p-3 sm:p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className={`flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl ${stat.bg}`}>
                {stat.icon}
              </div>
              <ArrowUpRight size={16} strokeWidth={1.75} className="text-bodydark" />
            </div>
            <div className="mt-3 sm:mt-4">
              <h4 className="text-xl sm:text-2xl font-bold text-black dark:text-white">{stat.value}</h4>
              <p className="text-xs sm:text-sm font-medium text-body mt-0.5">{stat.title}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Enrollment Chart */}
      <div className="mt-4 sm:mt-6">
        <div className="card p-3 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white">Student Enrollment</h3>
              <p className="text-xs sm:text-sm text-body mt-0.5">
                {chartTotal} student{chartTotal === 1 ? '' : 's'} in {groupLabels[group].toLowerCase()}
              </p>
            </div>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="text-xs border border-border dark:border-graydark rounded-lg px-3 py-1.5 bg-white dark:bg-boxdark text-body"
              aria-label="Filter enrollment by class group"
            >
              {Object.entries(groupLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div className="overflow-x-auto -mx-3 sm:mx-0">
            <div className="min-w-[600px] sm:min-w-0">
              {chartEnrollment.length > 0 ? (
                <Suspense
                  fallback={
                    <div className="flex h-[350px] items-center justify-center text-sm text-body">
                      Loading chart...
                    </div>
                  }
                >
                  <ReactApexChart
                    options={enrollmentChartOptions}
                    series={[{ name: 'Students', data: chartEnrollment.map(e => e.students) }]}
                    type="bar"
                    height={350}
                  />
                </Suspense>
              ) : (
                <div className="py-24 text-center text-sm text-body">
                  No students in this class group yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-4 sm:mt-6 grid grid-cols-12 gap-2 sm:gap-4 md:gap-6">
        {/* Recent Posts */}
        <div className="col-span-12 xl:col-span-7 card">
          <div className="card-header">
            <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white">Latest Posts</h3>
            <Link to="/posts" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
              VIEW ALL <ArrowUpRight size={12} strokeWidth={1.75} />
            </Link>
          </div>
          <div className="divide-y divide-border dark:divide-graydark">
            {latestPosts.length > 0 ? (
              latestPosts.map((post: any) => (
                <Link
                  key={post.id}
                  to={`/posts?q=${encodeURIComponent(post.title)}`}
                  className="flex items-start gap-3 sm:gap-4 px-3 sm:px-5 py-3 sm:py-4 hover:bg-gray-50 dark:hover:bg-boxdark-2 transition-colors"
                >
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <FileText size={16} strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-black dark:text-white truncate">{post.title}</p>
                    <div className="flex items-center gap-2 sm:gap-3 mt-1">
                      <span className="text-xs text-body">{post.category}</span>
                      <span className="text-xs text-body">•</span>
                      <span className="text-xs text-body">{post.date}</span>
                      <span className="text-xs text-body">•</span>
                      <span className="text-xs text-body">{(post.views || 0).toLocaleString()} views</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="px-3 sm:px-5 py-8 text-center text-sm text-body">No published posts yet</div>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="col-span-12 xl:col-span-5 card">
          <div className="card-header">
            <h3 className="text-base sm:text-lg font-semibold text-black dark:text-white">
              {upcomingEvents.length > 0 ? 'Upcoming Events' : 'School Events'}
            </h3>
            <Link to="/calendar" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
              VIEW ALL <ArrowUpRight size={12} strokeWidth={1.75} />
            </Link>
          </div>
          <div className="px-3 sm:px-5 py-3 sm:py-4">
            {displayedEvents.length > 0 ? (
              <ul className="space-y-2 sm:space-y-3">
                {displayedEvents.map((event: any) => (
                  <li key={event.id}>
                    <Link
                      to={`/calendar?q=${encodeURIComponent(event.title)}`}
                      className="flex items-start gap-3 rounded-lg px-2 py-1.5 -mx-2 hover:bg-gray-50 dark:hover:bg-boxdark-2 transition-colors"
                    >
                      <div className={`h-2 w-2 rounded-full ${event.color} mt-2 shrink-0`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-black dark:text-white truncate">{event.title}</p>
                        <p className="text-xs text-body mt-0.5">{event.date}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="py-8 text-center text-sm text-body">No events yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
