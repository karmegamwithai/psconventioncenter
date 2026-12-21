export interface BookingRecord {
  id: number;
  referenceCode: string;
  customerName: string;
  phoneNumber: string;
  email: string;
  eventDate: string;
  eventDates: string;
  session: string;
  eventType: string;
  hallSelection?: string;
  expectedGuests: number;
  cateringPreference: string;
  guestRoomRequirement?: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ContactRecord {
  id: number;
  name: string;
  phoneNumber: string;
  message: string;
  status: string;
  submissionDate: string;
}

export interface EnhancedDashboardStats {
  totalBookings: number;
  todayBookings: number;
  yesterdayBookings: number;
  todayDelta: number | null;
  weekBookings: number;
  prevWeekBookings: number;
  weekDelta: number | null;
  monthBookings: number;
  prevMonthBookings: number;
  monthDelta: number | null;
  pendingBookings: number;
  confirmedBookings: number;
  rejectedBookings: number;
  cancelledBookings: number;
  totalEnquiries: number;
  totalContacts: number;
  unreadContacts: number;
  totalGalleryImages: number;
}

export interface AnalyticsBucket {
  key: string;
  label: string;
  total: number;
  confirmed: number;
  pending: number;
  rejected: number;
  cancelled: number;
}

export interface StatusDistributionItem {
  status: 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'CANCELLED';
  count: number;
  percentage: number;
}

export interface EventCategoryItem {
  category: string;
  total: number;
  confirmed: number;
  pending: number;
  rejected: number;
  cancelled: number;
  percentage: number;
}

export interface AnalyticsResponse {
  range: { startDate: string | null; endDate: string | null };
  summary: {
    totalBookings: number;
    confirmedBookings: number;
    pendingBookings: number;
    rejectedBookings: number;
    cancelledBookings: number;
  };
  barChart: {
    granularity: string;
    series: AnalyticsBucket[];
  };
  trendChart: {
    granularity: string;
    series: AnalyticsBucket[];
  };
  statusDistribution: StatusDistributionItem[];
  eventCategories: {
    granularity: string;
    startDate: string;
    endDate: string;
    total: number;
    items: EventCategoryItem[];
  };
  filterOptions: {
    eventTypes: string[];
    halls: string[];
  };
}

export interface PdfReportData {
  generatedAt: string;
  reportType: string;
  periodLabel: string;
  startDate: string;
  endDate: string;
  summary: AnalyticsResponse['summary'];
  barChart: AnalyticsResponse['barChart'];
  trendChart: AnalyticsResponse['trendChart'];
  statusDistribution: StatusDistributionItem[];
  eventCategories: AnalyticsResponse['eventCategories'];
  bookings: BookingRecord[];
}

export const BOOKING_STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED'] as const;

export const HALL_FILTER_OPTIONS = [
  'Main Hall (Hall 1)',
  'Hall 2',
  'Hall 3',
] as const;

export const STATUS_COLORS: Record<string, string> = {
  PENDING: '#C5A45D',
  CONFIRMED: '#1E6B4F',
  REJECTED: '#7F1D1D',
  CANCELLED: '#52525B',
};

export function formatBookingDates(eventDatesRaw: string, fallbackDate: string): string[] {
  try {
    const parsed = JSON.parse(eventDatesRaw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // fallback
  }
  return fallbackDate ? [fallbackDate] : [];
}

export function formatDisplayDateTime(iso?: string): string {
  if (!iso) return 'N/A';
  const dt = new Date(iso);
  if (isNaN(dt.getTime())) return iso;
  return dt.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatBookingStatusLabel(status: string): string {
  const s = (status || 'PENDING').toUpperCase();
  if (s === 'CONFIRMED') return 'Confirmed';
  if (s === 'REJECTED') return 'Rejected';
  if (s === 'CANCELLED') return 'Cancelled';
  if (s === 'RESOLVED') return 'Resolved';
  if (s === 'READ') return 'Read';
  if (s === 'UNREAD') return 'Unread';
  return 'Pending';
}

export function getStatusBadgeClasses(status: string): string {
  const s = (status || 'PENDING').toUpperCase();
  if (s === 'CONFIRMED' || s === 'RESOLVED') {
    return 'bg-emerald-50 border-emerald-400 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300';
  }
  if (s === 'REJECTED') {
    return 'bg-rose-50 border-rose-400 text-rose-800 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-300';
  }
  if (s === 'CANCELLED') {
    return 'bg-zinc-100 border-zinc-400 text-zinc-700 dark:bg-zinc-900 dark:border-zinc-600 dark:text-zinc-300';
  }
  if (s === 'READ') {
    return 'bg-blue-50 border-blue-400 text-blue-800 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-300';
  }
  return 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300';
}

export function formatDeltaText(delta: number | null, comparisonLabel: string): string {
  if (delta === null) return `No ${comparisonLabel} baseline`;
  if (delta === 0) return `Same as ${comparisonLabel}`;
  return `${delta > 0 ? '+' : ''}${delta}% vs ${comparisonLabel}`;
}
