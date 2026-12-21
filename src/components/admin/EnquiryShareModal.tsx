import React, { useState, useEffect } from 'react';
import {
  X,
  Copy,
  Check,
  Share2,
  Download,
  Phone,
  Mail,
  Calendar,
  Building2,
  BedDouble,
  Users,
  ExternalLink,
  Image as ImageIcon,
} from 'lucide-react';
import {
  EnquiryCardData,
  generateEnquirySummaryImage,
  buildWhatsAppPrefilledText,
} from '../../utils/enquiryImageGenerator';
import { formatBookingStatusLabel, getStatusBadgeClasses } from '../../utils/adminAnalyticsUtils';

interface EnquiryShareModalProps {
  data: EnquiryCardData;
  onClose: () => void;
  onStatusActions?: React.ReactNode;
  onNotice: (type: 'success' | 'error', text: string) => void;
}

export const EnquiryShareModal: React.FC<EnquiryShareModalProps> = ({
  data,
  onClose,
  onStatusActions,
  onNotice,
}) => {
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [shareHint, setShareHint] = useState<string | null>(null);

  const fileSlug = (data.referenceCode || data.clientName || 'enquiry')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .toLowerCase();
  const fileName = `padmasena-${fileSlug}.png`;

  const generateCard = async () => {
    setGeneratingImage(true);
    setShareHint(null);
    try {
      const { dataUrl, blob } = await generateEnquirySummaryImage(data);
      setPreviewUrl(dataUrl);
      setPreviewBlob(blob);
      return { dataUrl, blob };
    } catch {
      onNotice('error', 'Could not generate the enquiry summary image.');
      return null;
    } finally {
      setGeneratingImage(false);
    }
  };

  useEffect(() => {
    setPreviewUrl(null);
    setPreviewBlob(null);
    setShareHint(null);
  }, [data.referenceCode, data.clientName, data.message, data.status]);

  const handleCopyText = async (text: string, type: 'message' | 'ref') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    if (type === 'message') {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } else {
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  const handleDownloadImage = async () => {
    let targetUrl = previewUrl;
    if (!targetUrl) {
      const generated = await generateCard();
      if (!generated) return;
      targetUrl = generated.dataUrl;
    }
    const link = document.createElement('a');
    link.href = targetUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotice('success', 'Enquiry summary image downloaded.');
  };

  const handleWhatsAppShare = async () => {
    setShareHint(null);
    const generated =
      previewBlob && previewUrl
        ? { dataUrl: previewUrl, blob: previewBlob }
        : await generateCard();
    if (!generated) return;

    const textSummary = buildWhatsAppPrefilledText(data);

    // 1. Attempt native file sharing on supported mobile/modern browsers
    try {
      const imageFile = new File([generated.blob], fileName, { type: 'image/png' });
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        typeof navigator.share === 'function' &&
        navigator.canShare({ files: [imageFile] })
      ) {
        await navigator.share({
          files: [imageFile],
          title: data.referenceCode
            ? `Padmasena Enquiry ${data.referenceCode}`
            : 'Padmasena Client Enquiry',
          text: textSummary,
        });
        onNotice('success', 'Enquiry summary image handed off to the share sheet.');
        return;
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
    }

    // 2. Fallback: truthful guidance — never claim an image was sent when only a text link is available
    setShareHint(
      'Direct image attachment sharing is not supported in this browser. Download the generated card image below to attach it in WhatsApp manually, or open WhatsApp with the prefilled text summary.'
    );
  };

  const whatsAppTextHref = `https://wa.me/?text=${encodeURIComponent(
    buildWhatsAppPrefilledText(data)
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#0c2317] w-full max-w-2xl max-h-[92vh] overflow-y-auto border border-[#C5A45D] border-t-4 shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#141414] text-white p-5 flex items-center justify-between border-b border-[#C5A45D]/40">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A45D] font-bold block">
              {data.isContactOnly ? 'CONTACT ENQUIRY DETAILS' : 'BOOKING ENQUIRY DETAILS'}
            </span>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <h3 className="text-xl sm:text-2xl font-bold font-['Cormorant_Garamond',serif]">
                {data.referenceCode || data.clientName}
              </h3>
              {data.referenceCode && (
                <button
                  type="button"
                  onClick={() => handleCopyText(data.referenceCode!, 'ref')}
                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 hover:bg-[#C5A45D] hover:text-[#111111] text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer"
                >
                  {copiedRef ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedRef ? 'Copied' : 'Copy Ref'}</span>
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-300 hover:text-white p-1 cursor-pointer"
            aria-label="Close detail modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
          {/* Status + Submitted Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200 dark:border-white/10">
            <span
              className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border ${getStatusBadgeClasses(
                data.status
              )}`}
            >
              {formatBookingStatusLabel(data.status)}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Submitted: <strong className="text-[#141414] dark:text-gray-200">{data.submissionDate}</strong>
            </span>
          </div>

          {/* Client & Event Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
              <span className="text-[10px] uppercase font-bold text-gray-500 block">Client Name</span>
              <span className="font-bold text-[#141414] dark:text-white mt-0.5 block">
                {data.clientName}
              </span>
            </div>

            <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
              <span className="text-[10px] uppercase font-bold text-gray-500 block">Phone Number</span>
              <span className="font-semibold text-[#8A6F32] dark:text-[#C5A45D] mt-0.5 inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                {data.phoneNumber}
              </span>
            </div>

            {data.email && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Email Address</span>
                <span className="font-medium text-[#141414] dark:text-gray-200 mt-0.5 inline-flex items-center gap-1.5 break-all">
                  <Mail className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  {data.email}
                </span>
              </div>
            )}

            {data.eventCategory && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Event Category</span>
                <span className="font-semibold text-[#141414] dark:text-white mt-0.5 block">
                  {data.eventCategory}
                </span>
              </div>
            )}

            {data.eventDate && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Event Date</span>
                <span className="font-semibold text-[#141414] dark:text-white mt-0.5 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  {data.eventDate}
                </span>
              </div>
            )}

            {data.hallSelection && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Hall Selection</span>
                <span className="font-semibold text-[#141414] dark:text-white mt-0.5 inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  {data.hallSelection}
                </span>
              </div>
            )}

            {data.guestRoomRequirement && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">
                  Guest Room Requirement
                </span>
                <span className="font-semibold text-[#141414] dark:text-white mt-0.5 inline-flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  {data.guestRoomRequirement}
                </span>
              </div>
            )}

            {data.expectedGuests !== undefined && data.expectedGuests > 0 && (
              <div className="p-3 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Number of Guests</span>
                <span className="font-semibold text-[#141414] dark:text-white mt-0.5 inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                  {data.expectedGuests}
                </span>
              </div>
            )}
          </div>

          {/* Complete Original Client Message */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] uppercase font-bold tracking-wider text-gray-500">
                Complete Client Message
              </span>
              <button
                type="button"
                onClick={() => handleCopyText(data.message || '', 'message')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F2] dark:bg-[#07150e] border border-[#C5A45D]/50 text-[#141414] dark:text-[#C5A45D] hover:bg-[#141414] hover:text-[#C5A45D] text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer"
              >
                {copiedMessage ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMessage ? 'Message Copied' : 'Copy Message'}</span>
              </button>
            </div>
            <div className="p-4 bg-[#FAF8F2] dark:bg-[#07150e] border border-gray-200 dark:border-white/10 text-[#141414] dark:text-gray-200 leading-relaxed whitespace-pre-wrap break-words max-h-60 overflow-y-auto">
              {data.message || 'No additional message provided.'}
            </div>
          </div>

          {/* Share as Image via WhatsApp Controls */}
          <div className="p-4 bg-[#141414] text-white border border-[#C5A45D]/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A45D] font-bold block">
                  Share Enquiry Card
                </span>
                <p className="text-xs text-gray-300 mt-0.5">
                  Generate a branded black, white &amp; gold summary image for WhatsApp.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={generatingImage}
                onClick={handleWhatsAppShare}
                className="px-4 py-2 bg-[#25D366] hover:bg-[#1fb958] text-[#07150e] text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{generatingImage ? 'Generating...' : 'Share on WhatsApp'}</span>
              </button>

              <button
                type="button"
                disabled={generatingImage}
                onClick={handleDownloadImage}
                className="px-4 py-2 bg-[#C5A45D] hover:bg-[#d8bc7a] text-[#111111] text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Image</span>
              </button>

              <button
                type="button"
                disabled={generatingImage}
                onClick={generateCard}
                className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#C5A45D]" />
                <span>{previewUrl ? 'Refresh Preview' : 'Preview Card'}</span>
              </button>
            </div>

            {shareHint && (
              <div className="p-3 bg-white/10 border border-[#C5A45D]/40 text-xs text-gray-200 space-y-2">
                <p>{shareHint}</p>
                <a
                  href={whatsAppTextHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366] text-[#07150e] font-bold uppercase text-[11px] tracking-wider"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open WhatsApp Text Link</span>
                </a>
              </div>
            )}

            {previewUrl && (
              <div className="pt-2 border-t border-white/10 flex justify-center">
                <img
                  src={previewUrl}
                  alt="Generated enquiry summary card preview"
                  className="max-h-72 w-auto border border-[#C5A45D]/50 shadow-lg"
                />
              </div>
            )}
          </div>

          {/* Footer Action Row */}
          <div className="pt-3 border-t border-gray-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">{onStatusActions}</div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-white/20 text-xs uppercase font-bold cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
