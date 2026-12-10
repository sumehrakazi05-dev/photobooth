import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Download, Film, Scissors, Smartphone, Video, X } from 'lucide-react';
import { ShareStripBar } from './ShareStripBar';
import { triggerVideoDownload } from '../utils/videoExport';

interface BoothDispenserModalProps {
  isOpen: boolean;
  stripDataUrl: string | null;
  templateName: string;
  caption?: string;
  onDownloadAgain: () => void;
  onDownloadDoubleSheet?: () => void;
  onDownloadStoryWallpaper?: () => void;
  onCopyPng?: () => void;
  copied?: boolean;
  onExportGif?: () => void;
  gifExporting?: boolean;
  btsVideoUrl?: string | null;
  btsVideoExt?: 'mp4' | 'webm';
  onExportVideo?: () => void;
  videoExporting?: boolean;
  onClose: () => void;
}

export const BoothDispenserModal: React.FC<BoothDispenserModalProps> = ({
  isOpen,
  stripDataUrl,
  templateName,
  caption = '',
  onDownloadAgain,
  onDownloadDoubleSheet,
  onDownloadStoryWallpaper,
  onCopyPng,
  copied = false,
  onExportGif,
  gifExporting = false,
  btsVideoUrl = null,
  btsVideoExt = 'webm',
  onExportVideo,
  videoExporting = false,
  onClose,
}) => {
  const [dispensed, setDispensed] = useState(false);
  const [viewMode, setViewMode] = useState<'strip' | 'bts'>('strip');

  useEffect(() => {
    if (!isOpen || !stripDataUrl) {
      setDispensed(false);
      setViewMode('strip');
      return;
    }
    setDispensed(false);
    setViewMode('strip');
    const timer = window.setTimeout(() => {
      setDispensed(true);
    }, 1650);
    return () => window.clearTimeout(timer);
  }, [isOpen, stripDataUrl]);

  return (
    <AnimatePresence>
      {isOpen && stripDataUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#23191B]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#FCF9F7] rounded-3xl border border-[#E8DFD8] shadow-2xl overflow-hidden my-auto"
          >
            {/* Photo Booth Top Dispenser Housing */}
            <div className="bg-[#EFE6E0] px-6 pt-5 pb-4 border-b border-[#DFD2C9]">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#23191B]">
                    MochiSnap Print Slot
                  </h3>
                  <p className="text-xs text-[#6E5E61]">
                    {dispensed
                      ? `${templateName} ready · PNG downloaded`
                      : 'Printing your photo roll…'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dispenser"
                  className="p-2 rounded-xl text-[#6E5E61] hover:text-[#23191B] hover:bg-white/60 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Recessed Dark Dispenser Chute */}
              <div className="relative h-4 rounded-full bg-[#1C1618] shadow-[inset_0_3px_6px_rgba(0,0,0,0.7)] border-b border-white/60 flex items-center justify-center">
                <div className="w-[92%] h-[2px] bg-white/10 rounded-full" />
              </div>
            </div>

            {/* Ejection Tray Area (Clipped at top lip so photo emerges from the slot) */}
            <div className="relative px-6 pb-5 pt-0 bg-gradient-to-b from-[#E5D9D1]/60 via-[#FCF9F7] to-[#FCF9F7] overflow-hidden">
              {/* Top lip shadow cast onto emerging photo */}
              <div className="pointer-events-none relative z-20 h-4 -mx-6 bg-gradient-to-b from-black/15 to-transparent" />

              {btsVideoUrl && (
                <div className="flex justify-center pt-1 pb-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE6E0]">
                    <button
                      type="button"
                      onClick={() => setViewMode('strip')}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'strip'
                          ? 'bg-white text-[#23191B] shadow-xs'
                          : 'text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      Photo Print
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('bts')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'bts'
                          ? 'bg-white text-[#BE123C] shadow-xs'
                          : 'text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      BTS Video
                    </button>
                  </div>
                </div>
              )}

              <div className="flex justify-center overflow-hidden -mt-1 pt-2 pb-2">
                {viewMode === 'bts' && btsVideoUrl ? (
                  <video
                    src={btsVideoUrl}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="max-h-[38vh] w-auto rounded-xl shadow-[0_16px_38px_-12px_rgba(35,25,27,0.34)] border border-[#E8DFD8] bg-[#23191B]"
                  />
                ) : (
                  <motion.div
                    key={stripDataUrl.slice(-24)}
                    initial={{ y: '-104%' }}
                    animate={{
                      y: ['-104%', '-76%', '-72%', '-44%', '-40%', '-12%', '0%'],
                    }}
                    transition={{
                      duration: 1.65,
                      times: [0, 0.2, 0.34, 0.54, 0.68, 0.86, 1],
                      ease: 'easeOut',
                    }}
                    className="relative flex justify-center"
                  >
                    <img
                      src={stripDataUrl}
                      alt="Printed photobooth strip emerging from dispenser"
                      className="max-h-[38vh] w-auto object-contain rounded-xl shadow-[0_16px_38px_-12px_rgba(35,25,27,0.34)] border border-[#E8DFD8]"
                    />
                  </motion.div>
                )}
              </div>

              {/* Status & Quick Export Row */}
              <div className="mt-4 pt-4 border-t border-[#EAE0D8] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#23191B]">
                    {dispensed ? (
                      <>
                        <span className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>Saved to your downloads</span>
                      </>
                    ) : (
                      <span className="text-[#6E5E61]">Feeding photo paper…</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#6E5E61] hover:text-[#23191B] hover:bg-[#EFE6E0]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back to Studio
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onDownloadAgain}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E11D48] text-white text-xs font-semibold hover:bg-[#BE123C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save PNG
                  </button>
                  {onDownloadDoubleSheet && (
                    <button
                      type="button"
                      onClick={onDownloadDoubleSheet}
                      title="Download 2-up side-by-side cut sheet"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-xs font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      2× Sheet
                    </button>
                  )}
                  {onDownloadStoryWallpaper && (
                    <button
                      type="button"
                      onClick={onDownloadStoryWallpaper}
                      title="Download 9:16 Phone Wallpaper & Story graphic"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-xs font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      Story 9:16
                    </button>
                  )}
                  {onExportGif && (
                    <button
                      type="button"
                      onClick={onExportGif}
                      disabled={gifExporting}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C] text-xs font-semibold hover:bg-[#FFE4E6] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      <Film className="w-3.5 h-3.5" />
                      {gifExporting ? 'Making GIF…' : 'GIF'}
                    </button>
                  )}
                  {(btsVideoUrl || onExportVideo) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (btsVideoUrl && viewMode === 'bts') {
                          triggerVideoDownload(
                            btsVideoUrl,
                            `mochisnap-bts-${Date.now()}.${btsVideoExt}`
                          );
                        } else if (onExportVideo) {
                          onExportVideo();
                        } else if (btsVideoUrl) {
                          triggerVideoDownload(
                            btsVideoUrl,
                            `mochisnap-bts-${Date.now()}.${btsVideoExt}`
                          );
                        }
                      }}
                      disabled={videoExporting}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C] text-xs font-semibold hover:bg-[#FFE4E6] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      <Video className="w-3.5 h-3.5" />
                      {videoExporting
                        ? 'Video…'
                        : btsVideoUrl
                          ? 'Save BTS'
                          : 'BTS Video'}
                    </button>
                  )}
                  {onCopyPng && (
                    <button
                      type="button"
                      onClick={onCopyPng}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-xs font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </div>

                {/* Social Share Options (Instagram, Snapchat, WhatsApp) */}
                <div className="pt-3 border-t border-[#EAE0D8]">
                  <ShareStripBar
                    dataUrl={stripDataUrl}
                    templateName={templateName}
                    caption={caption}
                    compact
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
