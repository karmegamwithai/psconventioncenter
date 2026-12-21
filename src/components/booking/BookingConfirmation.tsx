import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  ArrowLeft,
  RefreshCw,
  Copy,
  Check,
  User,
  Phone,
  Building2,
  BedDouble,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BookingSubmissionResponse } from '../../types/booking';

interface BookingConfirmationProps {
  data: BookingSubmissionResponse;
  onGoHome: () => void;
  onNewEnquiry: () => void;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  data,
  onGoHome,
  onNewEnquiry,
}) => {
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#234D3C', '#C5A45D', '#E8F2E8', '#ffffff'],
      });
    } catch {
      // safe fallback
    }
  }, []);

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(data.reference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = data.reference;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  const formatSingleDate = (dateStr: string) =>
    new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const displayDates =
    data.selectedDates && data.selectedDates.length > 0
      ? data.selectedDates.map(formatSingleDate)
      : [formatSingleDate(data.eventDate)];

  const formatSubmissionDate = (iso: string) => {
    const dt = new Date(iso);
    if (isNaN(dt.getTime())) return iso;
    return dt.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSessionLabel = (s: string) => {
    switch (s) {
      case 'FULL_DAY':
        return 'Full Day';
      case 'MORNING':
        return 'Morning';
      case 'EVENING':
        return 'Evening';
      default:
        return s;
    }
  };

  return (
    <div className="max-w-2xl mx-auto my-6 sm:my-10 bg-white dark:bg-[#0c1f17] rounded-sm border border-[#C5A45D]/40 shadow-xl overflow-hidden transition-colors duration-300">
      {/* Top Banner */}
      <div className="bg-[#234D3C] dark:bg-[#07160e] text-white p-5 sm:p-8 text-center border-b border-[#C5A45D]/20">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#E8F2E8] dark:bg-[#122e22] text-[#234D3C] dark:text-[#C5A45D] flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <CheckCircle2 className="w-7 h-7 sm:w-9 sm:h-9 text-emerald-600 dark:text-emerald-400" />
        </div>

        <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight font-['Cormorant_Garamond',serif]">
          Booking Enquiry Submitted
        </h2>

        <p className="text-xs sm:text-sm text-gray-200 dark:text-gray-300 mt-2 max-w-lg mx-auto leading-relaxed">
          Your booking enquiry has been successfully submitted! Please save your booking reference number for future communication. Our team will contact you shortly.
        </p>

        {/* Reference Code with Copy Button */}
        <div className="mt-4 sm:mt-5 inline-flex flex-col sm:flex-row items-center gap-3 bg-black/30 dark:bg-black/50 border border-[#C5A45D] px-4 sm:px-5 py-2.5 rounded-sm">
          <div className="text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-wider text-gray-300 block font-['Urbanist','Outfit',sans-serif]">
              Booking Reference Number
            </span>
            <span className="text-lg sm:text-2xl font-bold text-[#C5A45D] tracking-widest font-mono">
              {data.reference}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyReference}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C5A45D] hover:bg-[#d8bc7a] text-[#07150e] text-[11px] uppercase font-bold tracking-wider transition-colors cursor-pointer"
            title="Copy Booking Reference Number"
          >
            {copiedRef ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Confirmation Summary Body */}
      <div className="p-4 sm:p-8 space-y-4 sm:space-y-5 bg-[#FAF8F2] dark:bg-[#091710]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Client Name
            </span>
            <div className="flex items-center gap-2 text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              <User className="w-4 h-4 text-[#C5A45D] shrink-0" />
              <span>{data.customerName}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Phone Number
            </span>
            <div className="flex items-center gap-2 text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              <Phone className="w-4 h-4 text-[#C5A45D] shrink-0" />
              <span>{data.mobileNumber}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20 sm:col-span-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5 font-['Urbanist','Outfit',sans-serif]">
              {displayDates.length > 1
                ? `Event Date (${displayDates.length} Selected Dates)`
                : 'Event Date'}
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              {displayDates.map((dLabel, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F2] dark:bg-[#07150e] border border-[#C5A45D]/40"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  <span>{dLabel}</span>
                </span>
              ))}
              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-gray-600 dark:text-gray-300">
                <Clock className="w-3.5 h-3.5 text-[#C5A45D]" />
                <span>{getSessionLabel(data.session)}</span>
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Event Category
            </span>
            <div className="flex items-center gap-2 text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              <Users className="w-4 h-4 text-[#C5A45D] shrink-0" />
              <span>{data.eventType}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Hall Selection
            </span>
            <div className="flex items-center gap-2 text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              <Building2 className="w-4 h-4 text-[#C5A45D] shrink-0" />
              <span>{data.hallSelection || 'Main Hall (Hall 1)'}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Guest Room Requirement
            </span>
            <div className="flex items-center gap-2 text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              <BedDouble className="w-4 h-4 text-[#C5A45D] shrink-0" />
              <span>{data.guestRoomRequirement || 'Decide Later'}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 block mb-1 font-['Urbanist','Outfit',sans-serif]">
              Booking Submission Date
            </span>
            <div className="text-sm font-bold text-[#234D3C] dark:text-[#d3e5dc]">
              {formatSubmissionDate(data.submittedAt)}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0e241b] p-4 rounded border border-gray-200 dark:border-[#C5A45D]/20 sm:col-span-2 flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 font-['Outfit',sans-serif]">
              Booking Status
            </span>
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Pending</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onGoHome}
            className="w-full sm:w-auto px-6 py-3 rounded-sm bg-white dark:bg-[#0e241b] text-[#234D3C] dark:text-gray-200 border border-[#234D3C] dark:border-[#C5A45D]/40 text-xs uppercase font-bold tracking-wider hover:bg-[#E8F2E8] dark:hover:bg-[#153427] transition-colors flex items-center justify-center gap-2 cursor-pointer font-['Outfit',sans-serif]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </button>

          <button
            onClick={onNewEnquiry}
            className="w-full sm:w-auto px-6 py-3 rounded-sm bg-[#234D3C] dark:bg-[#C5A45D] text-white dark:text-[#0e241b] text-xs uppercase font-bold tracking-wider hover:bg-[#17372a] dark:hover:bg-[#d8bc7a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md font-['Outfit',sans-serif]"
          >
            <RefreshCw className="w-4 h-4 text-[#C5A45D] dark:text-[#0e241b]" />
            <span>MAKE ANOTHER ENQUIRY</span>
          </button>
        </div>
      </div>
    </div>
  );
};
