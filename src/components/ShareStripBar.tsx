import React, { useState } from 'react';
import { Check, ExternalLink, Share2 } from 'lucide-react';
import {
  ShareOutcome,
  SharePlatform,
  shareStripToPlatform,
} from '../utils/shareStrip';

interface ShareStripBarProps {
  dataUrl: string;
  templateName: string;
  caption?: string;
  compact?: boolean;
}

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
  </svg>
);

const SnapchatGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.2c-2.9 0-4.8 1.9-4.8 4.8v1.7c-.6.2-1.3.1-1.7.6-.3.4-.1 1 .4 1.3.7.4 1 .7.6 1.5-.6 1.3-1.8 2.1-3.1 2.4-.4.1-.6.5-.5.8.2.5.9.8 1.9 1 .4.1.6.4.7.8.1.4.4.7.9.6.8-.2 1.7-.1 2.5.4 1 .6 2 1.4 3.1 1.4s2.1-.8 3.1-1.4c.8-.5 1.7-.6 2.5-.4.5.1.8-.2.9-.6.1-.4.3-.7.7-.8 1-.2 1.7-.5 1.9-1 .1-.3-.1-.7-.5-.8-1.3-.3-2.5-1.1-3.1-2.4-.4-.8-.1-1.1.6-1.5.5-.3.7-.9.4-1.3-.4-.5-1.1-.4-1.7-.6V8c0-2.9-1.9-4.8-4.8-4.8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.7 20.5l4.3-1A8.5 8.5 0 1 0 12 3.5Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M9.4 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .5-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.6-.4c.2-.1.4-.1.6 0l1.3.6c.2.1.4.3.4.5v.5c0 .4-.3.8-.8.9-.6.1-1.6.1-2.9-.5a8.2 8.2 0 0 1-3.4-3.4c-.6-1.3-.6-2.3-.5-2.9Z"
      fill="currentColor"
    />
  </svg>
);

export const ShareStripBar: React.FC<ShareStripBarProps> = ({
  dataUrl,
  templateName,
  caption = '',
  compact = false,
}) => {
  const [busyPlatform, setBusyPlatform] = useState<SharePlatform | null>(null);
  const [outcome, setOutcome] = useState<ShareOutcome | null>(null);

  const handleShare = async (platform: SharePlatform) => {
    setBusyPlatform(platform);
    try {
      const res = await shareStripToPlatform(platform, dataUrl, templateName, caption);
      setOutcome(res);
    } finally {
      setBusyPlatform(null);
    }
  };

  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-3'}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#23191B]">
          Share your photo strip
        </span>
        <span className="text-[11px] text-[#6E5E61]">
          Insta · Snap · WhatsApp
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => handleShare('instagram')}
          disabled={busyPlatform !== null}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] text-[#9D174D] text-xs font-semibold hover:bg-[#FCE7F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <InstagramGlyph className="w-3.5 h-3.5 shrink-0" />
          Instagram
        </button>

        <button
          type="button"
          onClick={() => handleShare('snapchat')}
          disabled={busyPlatform !== null}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#FDE68A] bg-[#FEFCE8] text-[#854D0E] text-xs font-semibold hover:bg-[#FEF9C3] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <SnapchatGlyph className="w-3.5 h-3.5 shrink-0" />
          Snapchat
        </button>

        <button
          type="button"
          onClick={() => handleShare('whatsapp')}
          disabled={busyPlatform !== null}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] text-xs font-semibold hover:bg-[#DCFCE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <WhatsAppGlyph className="w-3.5 h-3.5 shrink-0" />
          WhatsApp
        </button>

        <button
          type="button"
          onClick={() => handleShare('native')}
          disabled={busyPlatform !== null}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-xs font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Share2 className="w-3.5 h-3.5 shrink-0" />
          More
        </button>
      </div>

      {outcome && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#E8DFD8] text-xs text-[#23191B]">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </span>
            <span className="text-[#4A3B3E] leading-snug">{outcome.message}</span>
          </div>
          {outcome.externalUrl && outcome.externalLabel && (
            <a
              href={outcome.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#23191B] text-white text-[11px] font-semibold hover:bg-[#3A2B2E] transition-colors whitespace-nowrap shrink-0"
            >
              {outcome.externalLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
};
