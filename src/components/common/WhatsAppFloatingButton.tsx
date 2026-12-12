import React from 'react';

export interface WhatsAppFloatingButtonProps {
  /** WhatsApp phone number in international format without '+' or spaces */
  phoneNumber?: string;
  /** Pre-filled chat message */
  message?: string;
  /** Accessible label and tooltip text */
  tooltip?: string;
  /** Optional additional class names for the fixed wrapper */
  className?: string;
}

const DEFAULT_WHATSAPP_NUMBER = '919384691753';
const DEFAULT_WHATSAPP_MESSAGE =
  'Hello PADMASENA Convention Center, I would like to know more about your venue and event booking availability.';
const DEFAULT_TOOLTIP = 'Chat with us on WhatsApp';

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
  message = DEFAULT_WHATSAPP_MESSAGE,
  tooltip = DEFAULT_TOOLTIP,
  className = '',
}) => {
  const sanitizedPhone = phoneNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`fixed right-4 bottom-[76px] sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 z-[45] group ${className}`.trim()}
    >
      {/* Accessible Hover / Focus Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden sm:inline-flex items-center whitespace-nowrap rounded-full bg-[#17372a] dark:bg-[#0d241a] text-white text-xs font-medium tracking-wide px-3.5 py-2 shadow-lg border border-[#C5A45D]/35 absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200"
      >
        {tooltip}
        <span
          aria-hidden="true"
          className="w-2 h-2 bg-[#17372a] dark:bg-[#0d241a] border-r border-t border-[#C5A45D]/35 rotate-45 absolute -right-1 top-1/2 -translate-y-1/2"
        />
      </span>

      {/* Gentle Pulse Halo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 animate-[ping_2.8s_cubic-bezier(0,0,0.2,1)_infinite] motion-reduce:animate-none"
      />

      {/* Circular WhatsApp Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tooltip}
        title={tooltip}
        className="relative flex items-center justify-center w-[52px] h-[52px] md:w-14 md:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.5)] ring-1 ring-white/25 transition-all duration-300 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#06140e] cursor-pointer"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="w-7 h-7 md:w-[30px] md:h-[30px] transition-transform duration-300 group-hover:scale-105"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.348.613 4.642 1.778 6.662L2.667 29.333l6.835-1.792A13.274 13.274 0 0 0 16.002 29.333C23.363 29.333 29.333 23.363 29.333 16S23.363 2.667 16.002 2.667zm0 24.444a11.08 11.08 0 0 1-5.657-1.548l-.406-.241-4.056 1.064 1.083-3.954-.264-.42a11.065 11.065 0 0 1-1.698-5.901c0-6.115 4.976-11.09 11.094-11.09 2.963 0 5.748 1.155 7.842 3.25a11.024 11.024 0 0 1 3.249 7.844c0 6.116-4.977 11.092-11.093 11.092zm6.084-8.308c-.333-.167-1.973-.974-2.279-1.085-.305-.111-.528-.167-.75.167-.222.333-.861 1.085-1.056 1.307-.194.222-.389.25-.722.083-.333-.167-1.408-.519-2.681-1.654-.99-.884-1.66-1.976-1.854-2.31-.194-.333-.021-.514.146-.68.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.807-1.028-2.474-.271-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012s-.583.083-.889.417c-.305.333-1.167 1.14-1.167 2.78 0 1.64 1.195 3.224 1.361 3.446.167.222 2.351 3.59 5.696 5.034.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.973-.807 2.251-1.586.278-.779.278-1.446.194-1.586-.083-.139-.305-.222-.639-.389z" />
        </svg>
      </a>
    </div>
  );
};
