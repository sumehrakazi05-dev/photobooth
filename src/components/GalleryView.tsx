import React, { useState } from 'react';
import { Download, Trash2, X, Camera, Copy, Check } from 'lucide-react';
import { SavedStrip } from '../types/photobooth';
import { copyPngDataUrlToClipboard, triggerPngDownload } from '../utils/canvasExport';

interface GalleryViewProps {
  strips: SavedStrip[];
  onDeleteStrip: (id: string) => void;
  onStartNewBooth: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  strips,
  onDeleteStrip,
  onStartNewBooth,
}) => {
  const [lightboxStrip, setLightboxStrip] = useState<SavedStrip | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (strip: SavedStrip) => {
    const ok = await copyPngDataUrlToClipboard(strip.dataUrl);
    if (ok) {
      setCopiedId(strip.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  if (strips.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E8DFD8] p-10 sm:p-14 text-center max-w-2xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center mx-auto mb-4">
          <Camera className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#23191B] mb-2">
          Your keepsake album is empty
        </h2>
        <p className="text-sm text-[#6E5E61] max-w-md mx-auto mb-6">
          Snap a few poses, pick your favorite template and stickers, then save or download your strip to see it collected here.
        </p>
        <button
          type="button"
          onClick={onStartNewBooth}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E11D48] text-white text-sm font-semibold hover:bg-[#BE123C] transition-colors cursor-pointer"
        >
          <Camera className="w-4 h-4" />
          Open Photo Booth
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#23191B]">
              Saved Keepsakes
            </h1>
            <p className="text-sm text-[#6E5E61] tabular-nums">
              {strips.length} {strips.length === 1 ? 'strip' : 'strips'} saved in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewBooth}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#23191B] text-white text-sm font-medium hover:bg-[#3A2B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            New Photoshoot
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {strips.map((strip) => (
            <div
              key={strip.id}
              className="bg-white rounded-2xl border border-[#E8DFD8] overflow-hidden flex flex-col shadow-xs"
            >
              <button
                type="button"
                onClick={() => setLightboxStrip(strip)}
                className="bg-[#F5EFEA] p-5 flex items-center justify-center h-80 overflow-hidden cursor-pointer group"
              >
                <img
                  src={strip.dataUrl}
                  alt={strip.caption || strip.templateName}
                  className="max-h-full w-auto object-contain rounded-lg shadow-sm group-hover:scale-[1.02] transition-transform duration-150"
                />
              </button>

              <div className="p-4 flex items-center justify-between gap-3 border-t border-[#EFE7E1]">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#23191B] truncate">
                    {strip.caption || strip.templateName}
                  </div>
                  <div className="text-xs text-[#6E5E61] truncate">
                    {strip.templateName} ·{' '}
                    {new Date(strip.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      triggerPngDownload(strip.dataUrl, `mochisnap-${strip.id}.png`)
                    }
                    title="Download PNG"
                    aria-label="Download strip"
                    className="p-2 rounded-lg border border-[#E8DFD8] text-[#23191B] hover:bg-[#F5EFEA] transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteStrip(strip.id)}
                    title="Delete saved strip"
                    aria-label="Delete strip"
                    className="p-2 rounded-lg border border-[#E8DFD8] text-[#6E5E61] hover:text-[#BE123C] hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxStrip && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxStrip(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-2xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#23191B]">
                  {lightboxStrip.caption || lightboxStrip.templateName}
                </h3>
                <p className="text-xs text-[#6E5E61]">
                  {lightboxStrip.templateName} ·{' '}
                  {new Date(lightboxStrip.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxStrip(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 w-full bg-[#F5EFEA] rounded-xl p-4 flex items-center justify-center overflow-auto">
              <img
                src={lightboxStrip.dataUrl}
                alt={lightboxStrip.caption || lightboxStrip.templateName}
                className="max-h-[65vh] w-auto object-contain rounded-lg shadow-md"
              />
            </div>

            <div className="w-full flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleCopy(lightboxStrip)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-sm font-medium hover:bg-[#F5EFEA] transition-colors cursor-pointer"
              >
                {copiedId === lightboxStrip.id ? (
                  <Check className="w-4 h-4 text-[#15803D]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copiedId === lightboxStrip.id ? 'Copied' : 'Copy PNG'}
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerPngDownload(
                    lightboxStrip.dataUrl,
                    `mochisnap-${lightboxStrip.id}.png`
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E11D48] text-white text-sm font-semibold hover:bg-[#BE123C] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
