import React, { useEffect, useRef, useState, useCallback } from 'react';
import Chart from 'chart.js/auto';
import {
  CalendarCheck,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  Clock,
  CheckCircle2,
  XCircle,
  Inbox,
  RefreshCw,
  FileDown,
  BarChart3,
  TrendingUp,
  PieChart,
  Layers,
  X,
} from 'lucide-react';
import {
  AnalyticsResponse,
  EnhancedDashboardStats,
  PdfReportData,
  STATUS_COLORS,
  formatBookingStatusLabel,
  formatDeltaText,
} from '../../utils/adminAnalyticsUtils';
import { generateBookingAnalyticsPdf } from '../../utils/pdfReportGenerator';

interface AdminAnalyticsPanelProps {
  stats: EnhancedDashboardStats;
  authToken: string;
  onNavigateTab: (tab: 'bookings' | 'contacts' | 'gallery') => void;
  onNotice: (type: 'success' | 'error', text: string) => void;
  refreshSignal: number;
}

const CHART_PALETTE = [
  '#141414',
  '#C5A45D',
  '#1E6B4F',
  '#7F1D1D',
  '#52525B',
  '#9A7B34',
  '#2F5243',
  '#A1A1AA',
];

const EMPTY_BUCKETS: AnalyticsResponse['barChart']['series'] = [];
const EMPTY_STATUS: AnalyticsResponse['statusDistribution'] = [];
const EMPTY_CATEGORIES: AnalyticsResponse['eventCategories']['items'] = [];

function useChartCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  config: any | null,
  deps: React.DependencyList
) {
  const chartInstanceRef = useRef<Chart | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !config) return;
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
      chartInstanceRef.current = null;
    }
    const existing = Chart.getChart(canvas);
    if (existing) {
      existing.destroy();
    }
    try {
      chartInstanceRef.current = new Chart(canvas, config);
    } catch (err) {
      console.error('[AdminAnalyticsPanel] Chart render error:', err);
    }
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
      const leftover = Chart.getChart(canvas);
      if (leftover) {
        leftover.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export const AdminAnalyticsPanel: React.FC<AdminAnalyticsPanelProps> = ({
  stats,
  authToken,
  onNavigateTab,
  onNotice,
  refreshSignal,
}) => {
  const [barGranularity, setBarGranularity] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly');
  const [trendGranularity, setTrendGranularity] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [categoryGranularity, setCategoryGranularity] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('yearly');
  const [categoryViewMode, setCategoryViewMode] = useState<'bar' | 'donut'>('bar');

  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // PDF report download controls
  const [downloadingReport, setDownloadingReport] = useState<string | null>(null);
  const [customReportOpen, setCustomReportOpen] = useState<boolean>(false);
  const [customStart, setCustomStart] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().slice(0, 10);
  });
  const [customEnd, setCustomEnd] = useState<string>(() => new Date().toISOString().slice(0, 10));

  const barCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const categoryCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const analyticsAbortRef = useRef<AbortController | null>(null);

  const fetchAnalytics = useCallback(async () => {
    if (!authToken) return;
    if (analyticsAbortRef.current) {
      analyticsAbortRef.current.abort();
    }
    const controller = new AbortController();
    analyticsAbortRef.current = controller;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('granularity', barGranularity);
      params.set('trendGranularity', trendGranularity);
      params.set('categoryGranularity', categoryGranularity);
      if (startDate) params.set('startDate', startDate);
      if (endDate) params.set('endDate', endDate);

      const res = await fetch(`/api/admin/analytics?${params.toString()}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        signal: controller.signal,
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(errBody?.error || 'Failed to load analytics');
      }
      const data: AnalyticsResponse = await res.json();
      if (!controller.signal.aborted) {
        setAnalytics(data);
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      onNotice('error', err?.message || 'Unable to load booking analytics right now.');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [authToken, barGranularity, trendGranularity, categoryGranularity, startDate, endDate, onNotice]);

  useEffect(() => {
    fetchAnalytics();
    return () => {
      if (analyticsAbortRef.current) {
        analyticsAbortRef.current.abort();
      }
    };
  }, [fetchAnalytics, refreshSignal]);

  const handleDownloadReport = async (
    type: 'daily' | 'weekly' | 'monthly' | 'custom',
    rangeStart?: string,
    rangeEnd?: string
  ) => {
    if (!authToken) return;
    setDownloadingReport(type);
    try {
      const params = new URLSearchParams();
      params.set('type', type);
      if (rangeStart) params.set('startDate', rangeStart);
      if (rangeEnd) params.set('endDate', rangeEnd);

      const res = await fetch(`/api/admin/reports/data?${params.toString()}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(errBody?.error || 'Unable to fetch report data');
      }
      const reportData: PdfReportData = await res.json();
      await generateBookingAnalyticsPdf(reportData);
      onNotice('success', `PDF report downloaded (${reportData.periodLabel}).`);
      if (type === 'custom') setCustomReportOpen(false);
    } catch (err: any) {
      onNotice('error', err?.message || 'Failed to generate PDF report. Please try again.');
    } finally {
      setDownloadingReport(null);
    }
  };

  // Chart 1: Booking Volume Bar Chart
  const barSeries = analytics?.barChart?.series ?? EMPTY_BUCKETS;
  useChartCanvas(
    barCanvasRef,
    {
      type: 'bar',
      data: {
        labels: barSeries.length > 0 ? barSeries.map((s) => s.label) : ['No bookings in range'],
        datasets: [
          {
            label: 'Total Bookings',
            data: barSeries.length > 0 ? barSeries.map((s) => s.total) : [0],
            backgroundColor: '#C5A45D',
            hoverBackgroundColor: '#141414',
            borderRadius: 3,
            maxBarThickness: 44,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#141414',
            titleColor: '#C5A45D',
            bodyColor: '#FFFFFF',
            padding: 10,
            callbacks: {
              label: (ctx: any) => `Bookings: ${ctx.parsed?.y ?? 0}`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#52525B', font: { size: 11 } } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#52525B', font: { size: 11 } },
            grid: { color: 'rgba(197,164,93,0.16)' },
          },
        },
      },
    },
    [barSeries]
  );

  // Chart 2: Booking Trend Line Chart
  const trendSeries = analytics?.trendChart?.series ?? EMPTY_BUCKETS;
  useChartCanvas(
    lineCanvasRef,
    {
      type: 'line',
      data: {
        labels: trendSeries.length > 0 ? trendSeries.map((s) => s.label) : ['No bookings in range'],
        datasets: [
          {
            label: 'Total Enquiries',
            data: trendSeries.length > 0 ? trendSeries.map((s) => s.total) : [0],
            borderColor: '#141414',
            backgroundColor: 'rgba(20,20,20,0.08)',
            borderWidth: 2.5,
            tension: 0.35,
            pointRadius: 3.5,
            pointHoverRadius: 5,
          },
          {
            label: 'Confirmed',
            data: trendSeries.length > 0 ? trendSeries.map((s) => s.confirmed) : [0],
            borderColor: '#1E6B4F',
            backgroundColor: '#1E6B4F',
            borderWidth: 2,
            tension: 0.35,
            pointRadius: 3,
          },
          {
            label: 'Pending',
            data: trendSeries.length > 0 ? trendSeries.map((s) => s.pending) : [0],
            borderColor: '#C5A45D',
            backgroundColor: '#C5A45D',
            borderWidth: 2,
            tension: 0.35,
            pointRadius: 3,
          },
          {
            label: 'Cancelled',
            data: trendSeries.length > 0 ? trendSeries.map((s) => s.cancelled) : [0],
            borderColor: '#7F1D1D',
            backgroundColor: '#7F1D1D',
            borderWidth: 2,
            borderDash: [4, 3],
            tension: 0.35,
            pointRadius: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, usePointStyle: true, padding: 14, color: '#3F3F46', font: { size: 11 } },
          },
          tooltip: {
            backgroundColor: '#141414',
            titleColor: '#C5A45D',
            bodyColor: '#FFFFFF',
            padding: 10,
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#52525B', font: { size: 11 } } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#52525B', font: { size: 11 } },
            grid: { color: 'rgba(197,164,93,0.16)' },
          },
        },
      },
    },
    [trendSeries]
  );

  // Chart 3: Booking Status Donut Chart
  const statusItems = analytics?.statusDistribution ?? EMPTY_STATUS;
  const hasAnyStatus = statusItems.some((s) => s.count > 0);
  useChartCanvas(
    statusCanvasRef,
    {
      type: 'doughnut',
      data: {
        labels: hasAnyStatus ? statusItems.map((s) => formatBookingStatusLabel(s.status)) : ['No Bookings'],
        datasets: [
          {
            data: hasAnyStatus ? statusItems.map((s) => s.count) : [1],
            backgroundColor: hasAnyStatus ? statusItems.map((s) => STATUS_COLORS[s.status]) : ['#E4E4E7'],
            borderColor: '#FFFFFF',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#141414',
            titleColor: '#C5A45D',
            bodyColor: '#FFFFFF',
            padding: 10,
            callbacks: {
              label: (ctx: any) => {
                if (!hasAnyStatus) return 'No bookings recorded';
                const item = statusItems[ctx.dataIndex];
                if (!item) return '';
                return `${item.count} bookings (${item.percentage}%)`;
              },
            },
          },
        },
      },
    },
    [statusItems]
  );

  // Chart 4: Event-Wise Category Chart (Bar or Donut)
  const categoryItems = analytics?.eventCategories?.items ?? EMPTY_CATEGORIES;
  useChartCanvas(
    categoryCanvasRef,
    {
      type: categoryViewMode === 'donut' ? 'doughnut' : 'bar',
      data:
        categoryViewMode === 'donut'
          ? {
              labels: categoryItems.length > 0 ? categoryItems.map((c) => c.category) : ['No Data'],
              datasets: [
                {
                  data: categoryItems.length > 0 ? categoryItems.map((c) => c.total) : [1],
                  backgroundColor:
                    categoryItems.length > 0
                      ? categoryItems.map((_, idx) => CHART_PALETTE[idx % CHART_PALETTE.length])
                      : ['#E4E4E7'],
                  borderColor: '#FFFFFF',
                  borderWidth: 2,
                },
              ],
            }
          : {
              labels: categoryItems.length > 0 ? categoryItems.map((c) => c.category) : ['No Data'],
              datasets: [
                {
                  label: 'Total Enquiries',
                  data: categoryItems.length > 0 ? categoryItems.map((c) => c.total) : [0],
                  backgroundColor: '#141414',
                  borderRadius: 2,
                },
                {
                  label: 'Confirmed',
                  data: categoryItems.length > 0 ? categoryItems.map((c) => c.confirmed) : [0],
                  backgroundColor: '#1E6B4F',
                  borderRadius: 2,
                },
                {
                  label: 'Pending',
                  data: categoryItems.length > 0 ? categoryItems.map((c) => c.pending) : [0],
                  backgroundColor: '#C5A45D',
                  borderRadius: 2,
                },
              ],
            },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, padding: 12, color: '#3F3F46', font: { size: 11 } },
          },
          tooltip: {
            backgroundColor: '#141414',
            titleColor: '#C5A45D',
            bodyColor: '#FFFFFF',
            padding: 10,
          },
        },
        ...(categoryViewMode === 'bar'
          ? {
              scales: {
                x: { grid: { display: false }, ticks: { color: '#52525B', font: { size: 10 } } },
                y: {
                  beginAtZero: true,
                  ticks: { precision: 0, color: '#52525B', font: { size: 11 } },
                  grid: { color: 'rgba(197,164,93,0.16)' },
                },
              },
            }
          : { cutout: '56%' }),
      },
    },
    [categoryItems, categoryViewMode]
  );

  const kpiCards = [
    {
      label: 'Total Bookings',
      value: stats.totalBookings,
      sub: `${stats.rejectedBookings} Rejected • ${stats.cancelledBookings} Cancelled`,
      icon: CalendarCheck,
      accent: 'border-l-[#141414] dark:border-l-[#C5A45D]',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: "Today's Bookings",
      value: stats.todayBookings,
      sub: formatDeltaText(stats.todayDelta, 'yesterday'),
      icon: CalendarDays,
      accent: 'border-l-[#C5A45D]',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: "This Week's Bookings",
      value: stats.weekBookings,
      sub: formatDeltaText(stats.weekDelta, 'last week'),
      icon: CalendarRange,
      accent: 'border-l-[#141414] dark:border-l-[#C5A45D]',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: "This Month's Bookings",
      value: stats.monthBookings,
      sub: formatDeltaText(stats.monthDelta, 'last month'),
      icon: CalendarClock,
      accent: 'border-l-[#C5A45D]',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: 'Pending Enquiries',
      value: stats.pendingBookings,
      sub: 'Awaiting venue review',
      icon: Clock,
      accent: 'border-l-amber-500',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: 'Confirmed Bookings',
      value: stats.confirmedBookings,
      sub: 'Reserved event slots',
      icon: CheckCircle2,
      accent: 'border-l-emerald-700',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: 'Cancelled Bookings',
      value: stats.cancelledBookings,
      sub: `${stats.rejectedBookings} rejected enquiries`,
      icon: XCircle,
      accent: 'border-l-zinc-500',
      onClick: () => onNavigateTab('bookings'),
    },
    {
      label: 'Total Enquiries',
      value: stats.totalEnquiries,
      sub: `${stats.totalContacts} contacts (${stats.unreadContacts} unread)`,
      icon: Inbox,
      accent: 'border-l-[#C5A45D]',
      onClick: () => onNavigateTab('contacts'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Action Strip: Date Range Filter & PDF Report Downloads */}
      <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8A6F32] dark:text-[#C5A45D] mr-1">
            Date Range
          </span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            aria-label="Analytics Start Date"
            className="px-3 py-1.5 text-xs bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-300 dark:border-white/20 text-[#141414] dark:text-white outline-none focus:border-[#C5A45D]"
          />
          <span className="text-xs text-gray-400">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            aria-label="Analytics End Date"
            className="px-3 py-1.5 text-xs bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-300 dark:border-white/20 text-[#141414] dark:text-white outline-none focus:border-[#C5A45D]"
          />
          {(startDate || endDate) && (
            <button
              type="button"
              onClick={() => {
                setStartDate('');
                setEndDate('');
              }}
              className="px-2.5 py-1.5 text-[11px] font-bold uppercase text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={fetchAnalytics}
            disabled={loading}
            className="px-3 py-1.5 bg-[#141414] dark:bg-[#C5A45D] text-[#C5A45D] dark:text-[#07150e] text-[11px] uppercase font-bold tracking-wider flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Download Report as PDF Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8A6F32] dark:text-[#C5A45D] flex items-center gap-1.5 mr-1">
            <FileDown className="w-3.5 h-3.5" />
            <span>PDF Report</span>
          </span>
          {(['daily', 'weekly', 'monthly'] as const).map((type) => (
            <button
              key={type}
              type="button"
              disabled={downloadingReport !== null}
              onClick={() => handleDownloadReport(type)}
              className="px-3 py-1.5 bg-[#FAF8F2] dark:bg-[#07150e] border border-[#C5A45D]/60 text-[#141414] dark:text-[#f3eedd] hover:bg-[#141414] hover:text-[#C5A45D] text-[11px] uppercase font-bold tracking-wider transition-colors cursor-pointer disabled:opacity-50"
            >
              {downloadingReport === type ? 'Generating...' : `${type}`}
            </button>
          ))}
          <button
            type="button"
            disabled={downloadingReport !== null}
            onClick={() => setCustomReportOpen(true)}
            className="px-3 py-1.5 bg-[#C5A45D] text-[#111111] hover:bg-[#d8bc7a] text-[11px] uppercase font-bold tracking-wider transition-colors cursor-pointer disabled:opacity-50"
          >
            Custom Range
          </button>
        </div>
      </div>

      {/* 8 Premium KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className={`text-left bg-white dark:bg-[#0c2317] p-5 border border-[#e2d8c3] dark:border-[#C5A45D]/30 border-l-4 ${card.accent} shadow-xs hover:shadow-md transition-all cursor-pointer`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 leading-snug">
                  {card.label}
                </span>
                <div className="w-9 h-9 shrink-0 bg-[#141414] dark:bg-[#07150e] text-[#C5A45D] flex items-center justify-center border border-[#C5A45D]/40">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#141414] dark:text-[#f3eedd] mt-2.5">
                {card.value}
              </div>
              <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-1.5 font-medium">
                {card.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Row 1 Charts: Bar Chart + Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Volume Bar Chart */}
        <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#C5A45D]" />
              <h3 className="text-base font-bold text-[#141414] dark:text-[#f3eedd] font-['Cormorant_Garamond',serif]">
                Booking Volume Analytics
              </h3>
            </div>
            <div className="flex flex-wrap gap-1">
              {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((gran) => (
                <button
                  key={gran}
                  type="button"
                  onClick={() => setBarGranularity(gran)}
                  className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-colors ${
                    barGranularity === gran
                      ? 'bg-[#141414] text-[#C5A45D]'
                      : 'bg-[#FAF8F2] dark:bg-[#07150e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10'
                  }`}
                >
                  {gran}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 relative">
            <canvas ref={barCanvasRef} />
          </div>
        </div>

        {/* Booking Trend Line Chart */}
        <div className="bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#C5A45D]" />
              <h3 className="text-base font-bold text-[#141414] dark:text-[#f3eedd] font-['Cormorant_Garamond',serif]">
                Booking Trend Over Time
              </h3>
            </div>
            <div className="flex flex-wrap gap-1">
              {(['daily', 'weekly', 'monthly'] as const).map((gran) => (
                <button
                  key={gran}
                  type="button"
                  onClick={() => setTrendGranularity(gran)}
                  className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-colors ${
                    trendGranularity === gran
                      ? 'bg-[#141414] text-[#C5A45D]'
                      : 'bg-[#FAF8F2] dark:bg-[#07150e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10'
                  }`}
                >
                  {gran}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 relative">
            <canvas ref={lineCanvasRef} />
          </div>
        </div>
      </div>

      {/* Row 2 Charts: Status Donut + Event-Wise Category Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Status Distribution Donut Chart */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
            <PieChart className="w-4 h-4 text-[#C5A45D]" />
            <h3 className="text-base font-bold text-[#141414] dark:text-[#f3eedd] font-['Cormorant_Garamond',serif]">
              Booking Status Distribution
            </h3>
          </div>
          <div className="h-52 relative">
            <canvas ref={statusCanvasRef} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {statusItems.map((item) => (
              <div
                key={item.status}
                className="p-2.5 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_COLORS[item.status] }}
                  />
                  <span className="text-xs font-semibold text-[#141414] dark:text-gray-200">
                    {formatBookingStatusLabel(item.status)}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#141414] dark:text-[#C5A45D]">
                  {item.count} ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Event-Wise Category Analytics */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0c2317] border border-[#e2d8c3] dark:border-[#C5A45D]/30 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#C5A45D]" />
              <h3 className="text-base font-bold text-[#141414] dark:text-[#f3eedd] font-['Cormorant_Garamond',serif]">
                Event-Wise Category Analytics
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex gap-1">
                {(['bar', 'donut'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCategoryViewMode(m)}
                    className={`px-2 py-1 text-[10px] uppercase font-bold tracking-wider cursor-pointer ${
                      categoryViewMode === m
                        ? 'bg-[#C5A45D] text-[#111111]'
                        : 'bg-[#FAF8F2] dark:bg-[#07150e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="flex gap-1">
                {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((gran) => (
                  <button
                    key={gran}
                    type="button"
                    onClick={() => setCategoryGranularity(gran)}
                    className={`px-2 py-1 text-[10px] uppercase font-bold tracking-wider cursor-pointer ${
                      categoryGranularity === gran
                        ? 'bg-[#141414] text-[#C5A45D]'
                        : 'bg-[#FAF8F2] dark:bg-[#07150e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10'
                    }`}
                  >
                    {gran}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-52 relative">
            <canvas ref={categoryCanvasRef} />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#141414] text-[#C5A45D] text-[10px] uppercase tracking-wider">
                  <th className="py-2 px-3">Event Category</th>
                  <th className="py-2 px-3 text-right">Total</th>
                  <th className="py-2 px-3 text-right">Confirmed</th>
                  <th className="py-2 px-3 text-right">Pending</th>
                  <th className="py-2 px-3 text-right">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                {categoryItems.map((cat) => (
                  <tr key={cat.category} className="hover:bg-[#FAF8F2] dark:hover:bg-[#07150e]/50">
                    <td className="py-2 px-3 font-semibold text-[#141414] dark:text-gray-100">
                      {cat.category}
                    </td>
                    <td className="py-2 px-3 text-right font-bold">{cat.total}</td>
                    <td className="py-2 px-3 text-right text-emerald-700 dark:text-emerald-400 font-semibold">
                      {cat.confirmed}
                    </td>
                    <td className="py-2 px-3 text-right text-amber-700 dark:text-amber-400 font-semibold">
                      {cat.pending}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-[#8A6F32] dark:text-[#C5A45D]">
                      {cat.percentage}%
                    </td>
                  </tr>
                ))}
                {categoryItems.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-gray-500">
                      No event bookings found for this period.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Custom Date Range PDF Report Modal */}
      {customReportOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCustomReportOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#0c2317] w-full max-w-md border border-[#C5A45D] border-t-4 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#141414] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A45D] font-bold">
                  PADMASENA REPORTS
                </span>
                <h3 className="text-xl font-bold font-['Cormorant_Garamond',serif]">
                  Custom Date Range PDF Report
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCustomReportOpen(false)}
                className="text-gray-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200 mb-1.5">
                  Start Date
                </label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-300 dark:border-white/20 outline-none focus:border-[#C5A45D]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200 mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-300 dark:border-white/20 outline-none focus:border-[#C5A45D]"
                />
              </div>
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCustomReportOpen(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-white/20 text-xs uppercase font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!customStart || !customEnd || downloadingReport === 'custom'}
                  onClick={() => handleDownloadReport('custom', customStart, customEnd)}
                  className="px-5 py-2 bg-[#141414] text-[#C5A45D] text-xs uppercase font-bold tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{downloadingReport === 'custom' ? 'Generating...' : 'Download PDF'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
