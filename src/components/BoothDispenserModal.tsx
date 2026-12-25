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
          className="fixed inset-0 z-50 bg-[#53363D]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#FFF8EF] rounded-3xl border border-[#E8C5CC] shadow-2xl overflow-hidden my-auto"
          >
            {/* Photo Booth Top Dispenser Housing */}
            <div className="bg-[#F5DCE2] px-6 pt-5 pb-4 border-b border-[#E8C5CC]">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#53363D]">
                    KISS &amp; CAPTURE Print Slot
                  </h3>
                  <p className="text-xs text-[#916C75]">
                    {dispensed
                      ? `${templateName} ready · PNG downloaded`
                      : 'Printing your photo roll…'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dispenser"
                  className="p-2 rounded-xl text-[#916C75] hover:text-[#53363D] hover:bg-white/60 transition-colors cursor-pointer"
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
            <div className="relative px-6 pb-5 pt-0 bg-gradient-to-b from-[#E5D9D1]/60 via-[#FFF8EF] to-[#FFF8EF] overflow-hidden">
              {/* Top lip shadow cast onto emerging photo */}
              <div className="pointer-events-none relative z-20 h-4 -mx-6 bg-gradient-to-b from-black/15 to-transparent" />

              {btsVideoUrl && (
                <div className="flex justify-center pt-1 pb-2">
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5DCE2]">
                    <button
                      type="button"
                      onClick={() => setViewMode('strip')}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'strip'
                          ? 'bg-white text-[#53363D] shadow-xs'
                          : 'text-[#916C75] hover:text-[#53363D]'
                      }`}
                    >
                      Photo Print
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('bts')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'bts'
                          ? 'bg-white text-[#A93B50] shadow-xs'
                          : 'text-[#916C75] hover:text-[#53363D]'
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
                    className="max-h-[38vh] w-auto rounded-xl shadow-[0_16px_38px_-12px_rgba(35,25,27,0.34)] border border-[#E8C5CC] bg-[#53363D]"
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
                      className="max-h-[38vh] w-auto object-contain rounded-xl shadow-[0_16px_38px_-12px_rgba(35,25,27,0.34)] border border-[#E8C5CC]"
                    />
                  </motion.div>
                )}
              </div>

              {/* Status & Quick Export Row */}
              <div className="mt-4 pt-4 border-t border-[#E8C5CC] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#53363D]">
                    {dispensed ? (
                      <>
                        <span className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>Saved to your downloads</span>
                      </>
                    ) : (
                      <span className="text-[#916C75]">Feeding photo paper…</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#916C75] hover:text-[#53363D] hover:bg-[#F5DCE2]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back to Studio
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onDownloadAgain}
                    className="btn-cherry-capture flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-[#FFF8EF] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save PNG
                  </button>
                  {onDownloadDoubleSheet && (
                    <button
                      type="button"
                      onClick={onDownloadDoubleSheet}
                      title="Download 2-up side-by-side cut sheet"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white text-[#53363D] text-xs font-medium hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white text-[#53363D] text-xs font-medium hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EAB5C1] bg-[#FFF1F3] text-[#A93B50] text-xs font-semibold hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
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
                            `kiss-and-capture-bts-${Date.now()}.${btsVideoExt}`
                          );
                        } else if (onExportVideo) {
                          onExportVideo();
                        } else if (btsVideoUrl) {
                          triggerVideoDownload(
                            btsVideoUrl,
                            `kiss-and-capture-bts-${Date.now()}.${btsVideoExt}`
                          );
                        }
                      }}
                      disabled={videoExporting}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EAB5C1] bg-[#FFF1F3] text-[#A93B50] text-xs font-semibold hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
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
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white text-[#53363D] text-xs font-medium hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                <div className="pt-3 border-t border-[#E8C5CC]">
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
