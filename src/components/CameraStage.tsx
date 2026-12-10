import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  FlipHorizontal2,
  ImagePlus,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  ArrowRight,
  Images,
  Grid3X3,
  Sun,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  UserRound,
  ArrowLeftRight,
  Video,
  Square,
  Download,
  Play,
  ArrowUpDown,
} from 'lucide-react';
import {
  BoothTemplate,
  CameraLensId,
  BackgroundCategory,
  FilterCategory,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
  PoseMode,
  RingLightColor,
} from '../types/photobooth';
import {
  CAMERA_LENSES,
  PHOTO_BACKGROUNDS,
  PHOTO_FILTERS,
  POSE_GUIDES,
} from '../data/presets';
import { playCountdownBeep, playShutterSound } from '../utils/sound';
import {
  CameraLensOverlay,
  LensThumbnailIcon,
  drawCameraLensOnCanvas,
  drawCameraLensSync,
} from './CameraLensOverlay';
import {
  detectSupportedVideoFormat,
  triggerVideoDownload,
} from '../utils/videoExport';
import { PoseGuideOverlay } from './PoseGuideOverlay';
import {
  PatternSvgLayer,
  PhotoBackdropFrame,
  getPhotoBackgroundCss,
} from './BackgroundPatternSvg';

interface CameraStageProps {
  template: BoothTemplate;
  photos: Array<string | null>;
  activeFilter: PhotoFilter;
  photoBg: PhotoBackground | null;
  bgShape: PhotoMaskShape;
  onSelectPhotoBg: (bg: PhotoBackground | null) => void;
  onSelectBgShape: (shape: PhotoMaskShape) => void;
  softGlow: number;
  onChangeSoftGlow: (val: number) => void;
  onSelectFilter: (filter: PhotoFilter) => void;
  onCaptureSlot: (slotIndex: number, dataUrl: string) => void;
  onBulkUpload: (dataUrls: string[]) => void;
  onClearSlot: (slotIndex: number) => void;
  onSwapSlots: (indexA: number, indexB: number) => void;
  onFlipSlot: (slotIndex: number) => void;
  onShuffleSlots: () => void;
  onReverseSlots: () => void;
  onFlipAllSlots: () => void;
  onClearAll: () => void;
  onLoadDemo: () => Promise<void>;
  onProceedToDesign: () => void;
  btsVideoUrl?: string | null;
  btsVideoExt?: 'mp4' | 'webm';
  onBtsVideoReady?: (url: string | null, ext: 'mp4' | 'webm') => void;
}

export const CameraStage: React.FC<CameraStageProps> = ({
  template,
  photos,
  activeFilter,
  photoBg,
  bgShape,
  onSelectPhotoBg,
  onSelectBgShape,
  softGlow,
  onChangeSoftGlow,
  onSelectFilter,
  onCaptureSlot,
  onBulkUpload,
  onClearSlot,
  onSwapSlots,
  onFlipSlot,
  onShuffleSlots,
  onReverseSlots,
  onFlipAllSlots,
  onClearAll,
  onLoadDemo,
  onProceedToDesign,
  btsVideoUrl = null,
  btsVideoExt = 'webm',
  onBtsVideoReady,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const singleSlotInputRef = useRef<HTMLInputElement | null>(null);
  const autoAbortRef = useRef<boolean>(false);

  const [cameraState, setCameraState] = useState<'idle' | 'requesting' | 'ready' | 'error'>('idle');
  const [cameraError, setCameraError] = useState<string>('');
  const [mirrored, setMirrored] = useState<boolean>(true);
  const [timerSeconds, setTimerSeconds] = useState<0 | 3 | 5 | 10>(3);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeLens, setActiveLens] = useState<CameraLensId>('clean');
  const [filterCat, setFilterCat] = useState<'all' | FilterCategory>('all');
  const [bgCat, setBgCat] = useState<'all' | BackgroundCategory>('all');
  const [liveTrayTab, setLiveTrayTab] = useState<'filters' | 'backgrounds'>('filters');
  const [targetSlot, setTargetSlot] = useState<number>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isAutoShooting, setIsAutoShooting] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [demoLoading, setDemoLoading] = useState<boolean>(false);
  const [uploadTargetIndex, setUploadTargetIndex] = useState<number>(0);

  // Pose Guide, Framing Grid & Studio Ring Light
  const [poseGuideEnabled, setPoseGuideEnabled] = useState<boolean>(true);
  const [poseMode, setPoseMode] = useState<PoseMode>('solo');
  const [poseIndex, setPoseIndex] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [ringLightOn, setRingLightOn] = useState<boolean>(false);
  const [ringLightColor, setRingLightColor] = useState<RingLightColor>('blush');
  const [cameraZoom, setCameraZoom] = useState<1 | 1.25 | 1.5 | 2>(1);
  const [exposureLevel, setExposureLevel] = useState<0 | 1 | 2>(0);

  // Live BTS Video Recording State
  const [btsEnabled, setBtsEnabled] = useState<boolean>(true);
  const [isRecordingBts, setIsRecordingBts] = useState<boolean>(false);
  const [btsPlayerOpen, setBtsPlayerOpen] = useState<boolean>(false);
  const btsRecorderRef = useRef<MediaRecorder | null>(null);
  const btsChunksRef = useRef<BlobPart[]>([]);
  const btsStreamRef = useRef<MediaStream | null>(null);
  const btsRafRef = useRef<number | null>(null);
  const btsSupported = useMemo(() => detectSupportedVideoFormat(), []);

  const btsLiveConfigRef = useRef({
    mirrored,
    cameraZoom,
    exposureLevel,
    activeFilter,
    softGlow,
    activeLens,
  });
  useEffect(() => {
    btsLiveConfigRef.current = {
      mirrored,
      cameraZoom,
      exposureLevel,
      activeFilter,
      softGlow,
      activeLens,
    };
  }, [mirrored, cameraZoom, exposureLevel, activeFilter, softGlow, activeLens]);

  const modePoses = useMemo(
    () => POSE_GUIDES.filter((p) => p.mode === poseMode),
    [poseMode]
  );
  const currentPose = modePoses[poseIndex % modePoses.length] ?? null;

  const activeLensRef = useRef<CameraLensId>(activeLens);
  useEffect(() => {
    activeLensRef.current = activeLens;
  }, [activeLens]);

  useEffect(() => {
    const firstEmpty = photos.slice(0, template.slotCount).findIndex((p) => !p);
    if (firstEmpty !== -1) {
      setTargetSlot(firstEmpty);
    } else if (targetSlot >= template.slotCount) {
      setTargetSlot(0);
    }
  }, [photos, template.slotCount]);

  const stopBtsRecording = useCallback(() => {
    if (btsRafRef.current !== null) {
      window.cancelAnimationFrame(btsRafRef.current);
      btsRafRef.current = null;
    }
    const rec = btsRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        // Ignore stop errors
      }
    } else {
      if (btsStreamRef.current) {
        btsStreamRef.current.getTracks().forEach((t) => t.stop());
        btsStreamRef.current = null;
      }
      setIsRecordingBts(false);
    }
  }, []);

  const startBtsRecording = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !btsSupported) return;
    if (btsRecorderRef.current && btsRecorderRef.current.state === 'recording') return;

    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stream = canvas.captureStream(24);
    btsStreamRef.current = stream;
    btsChunksRef.current = [];

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream, {
        mimeType: btsSupported.mimeType,
        videoBitsPerSecond: 1_800_000,
      });
    } catch {
      recorder = new MediaRecorder(stream);
    }

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) btsChunksRef.current.push(ev.data);
    };

    recorder.onstop = () => {
      if (btsRafRef.current !== null) {
        window.cancelAnimationFrame(btsRafRef.current);
        btsRafRef.current = null;
      }
      if (btsStreamRef.current) {
        btsStreamRef.current.getTracks().forEach((t) => t.stop());
        btsStreamRef.current = null;
      }
      setIsRecordingBts(false);
      if (btsChunksRef.current.length > 0 && onBtsVideoReady) {
        const mime = recorder.mimeType || btsSupported.mimeType;
        const blob = new Blob(btsChunksRef.current, { type: mime });
        const url = URL.createObjectURL(blob);
        const ext = mime.includes('mp4') ? 'mp4' : 'webm';
        onBtsVideoReady(url, ext);
        setBtsPlayerOpen(true);
      }
      btsRecorderRef.current = null;
    };

    const drawTick = () => {
      const v = videoRef.current;
      if (!v || v.readyState < 2) return;
      const cfg = btsLiveConfigRef.current;
      const vw = v.videoWidth || 640;
      const vh = v.videoHeight || 480;

      ctx.save();
      const filterParts: string[] = [];
      if (cfg.activeFilter.cssFilter !== 'none') {
        filterParts.push(cfg.activeFilter.cssFilter);
      }
      if (cfg.exposureLevel === 1) filterParts.push('brightness(1.1)');
      if (cfg.exposureLevel === 2) filterParts.push('brightness(1.2) contrast(1.04)');
      if (cfg.softGlow > 0) {
        filterParts.push(
          `brightness(${(1 + cfg.softGlow * 0.0014).toFixed(3)}) contrast(${(1 - cfg.softGlow * 0.0012).toFixed(3)})`
        );
      }
      if (filterParts.length > 0) ctx.filter = filterParts.join(' ');

      if (cfg.mirrored) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      const srcW = vw / cfg.cameraZoom;
      const srcH = vh / cfg.cameraZoom;
      const srcX = (vw - srcW) / 2;
      const srcY = (vh - srcH) / 2;
      ctx.drawImage(v, srcX, srcY, srcW, srcH, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      if (cfg.activeFilter.tintColor) {
        ctx.save();
        ctx.fillStyle = cfg.activeFilter.tintColor;
        ctx.globalAlpha = cfg.activeFilter.tintOpacity ?? 0.25;
        ctx.globalCompositeOperation = cfg.activeFilter.tintBlend || 'soft-light';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }

      drawCameraLensSync(ctx, canvas.width, canvas.height, cfg.activeLens);

      // Subtle BTS film badge on recorded clip
      ctx.save();
      ctx.fillStyle = 'rgba(35, 25, 27, 0.52)';
      ctx.beginPath();
      ctx.roundRect(16, canvas.height - 42, 166, 26, 8);
      ctx.fill();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(30, canvas.height - 29, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFDF9';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';
      ctx.fillText('BTS · MOCHISNAP', 42, canvas.height - 28.5);
      ctx.restore();
    };

    drawTick();
    recorder.start(250);
    btsRecorderRef.current = recorder;
    setIsRecordingBts(true);

    let lastTime = 0;
    const loop = (now: number) => {
      if (!btsRecorderRef.current || btsRecorderRef.current.state !== 'recording') return;
      if (now - lastTime >= 40) {
        drawTick();
        lastTime = now;
      }
      btsRafRef.current = window.requestAnimationFrame(loop);
    };
    btsRafRef.current = window.requestAnimationFrame(loop);
  }, [btsSupported, onBtsVideoReady]);

  const stopCamera = useCallback(() => {
    autoAbortRef.current = true;
    stopBtsRecording();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, [stopBtsRecording]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('error');
      setCameraError(
        'Camera access is not supported in this browser. You can upload photos or try demo portraits.'
      );
      return;
    }
    setCameraState('requesting');
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraState('ready');
    } catch {
      setCameraState('error');
      setCameraError(
        'Camera permission was declined or no webcam was found. Upload photos from your device or load demo portraits.'
      );
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  useEffect(() => {
    if (cameraState === 'ready' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraState]);

  const captureFrameFromVideo = useCallback(async (): Promise<string | null> => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return null;

    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 960;
    const canvas = document.createElement('canvas');
    canvas.width = vw;
    canvas.height = vh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.save();
    if (mirrored) {
      ctx.translate(vw, 0);
      ctx.scale(-1, 1);
    }
    if (exposureLevel > 0) {
      ctx.filter =
        exposureLevel === 1
          ? 'brightness(1.1)'
          : 'brightness(1.2) contrast(1.04)';
    }
    const srcW = vw / cameraZoom;
    const srcH = vh / cameraZoom;
    const srcX = (vw - srcW) / 2;
    const srcY = (vh - srcH) / 2;
    ctx.drawImage(video, srcX, srcY, srcW, srcH, 0, 0, vw, vh);
    ctx.restore();

    // Bake the live Snapchat-style lens overlay onto the snapped frame
    await drawCameraLensOnCanvas(ctx, vw, vh, activeLensRef.current);

    return canvas.toDataURL('image/jpeg', 0.94);
  }, [mirrored, cameraZoom, exposureLevel]);

  const triggerShutterEffect = useCallback(() => {
    if (soundEnabled) playShutterSound();
    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 180);
  }, [soundEnabled]);

  const runCountdown = useCallback(
    (seconds: number): Promise<boolean> => {
      return new Promise((resolve) => {
        if (seconds <= 0) {
          resolve(true);
          return;
        }
        let remaining = seconds;
        setCountdown(remaining);
        if (soundEnabled) playCountdownBeep(remaining === 1);

        const interval = window.setInterval(() => {
          if (autoAbortRef.current) {
            window.clearInterval(interval);
            setCountdown(null);
            resolve(false);
            return;
          }
          remaining -= 1;
          if (remaining <= 0) {
            window.clearInterval(interval);
            setCountdown(null);
            resolve(true);
          } else {
            setCountdown(remaining);
            if (soundEnabled) playCountdownBeep(remaining === 1);
          }
        }, 900);
      });
    },
    [soundEnabled]
  );

  const handleSingleSnap = useCallback(async () => {
    if (cameraState !== 'ready' || countdown !== null || isAutoShooting) return;
    autoAbortRef.current = false;
    const ok = await runCountdown(timerSeconds);
    if (!ok) return;

    const dataUrl = await captureFrameFromVideo();
    if (dataUrl) {
      triggerShutterEffect();
      onCaptureSlot(targetSlot, dataUrl);
      if (poseGuideEnabled && modePoses.length > 0) {
        setPoseIndex((i) => (i + 1) % modePoses.length);
      }
    }
  }, [
    cameraState,
    countdown,
    isAutoShooting,
    runCountdown,
    timerSeconds,
    captureFrameFromVideo,
    triggerShutterEffect,
    onCaptureSlot,
    targetSlot,
    poseGuideEnabled,
    modePoses.length,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.code === 'ArrowRight' && poseGuideEnabled && modePoses.length > 0) {
        e.preventDefault();
        setPoseIndex((i) => (i + 1) % modePoses.length);
        return;
      }
      if (e.code === 'ArrowLeft' && poseGuideEnabled && modePoses.length > 0) {
        e.preventDefault();
        setPoseIndex((i) => (i - 1 + modePoses.length) % modePoses.length);
        return;
      }
      if (e.code !== 'Space') return;
      if (cameraState === 'ready' && countdown === null && !isAutoShooting) {
        e.preventDefault();
        handleSingleSnap();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    cameraState,
    countdown,
    isAutoShooting,
    handleSingleSnap,
    poseGuideEnabled,
    modePoses.length,
  ]);

  const handleAutoShootSequence = async () => {
    if (cameraState !== 'ready' || countdown !== null || isAutoShooting) return;
    autoAbortRef.current = false;
    setIsAutoShooting(true);
    if (btsEnabled && btsSupported) {
      startBtsRecording();
    }

    const startIdx = photos.slice(0, template.slotCount).findIndex((p) => !p);
    const startFrom = startIdx === -1 ? 0 : startIdx;

    for (let idx = startFrom; idx < template.slotCount; idx++) {
      if (autoAbortRef.current) break;
      setTargetSlot(idx);
      const waitSeconds = timerSeconds === 0 ? 2 : timerSeconds;
      const ok = await runCountdown(waitSeconds);
      if (!ok || autoAbortRef.current) break;

      const dataUrl = await captureFrameFromVideo();
      if (dataUrl) {
        triggerShutterEffect();
        onCaptureSlot(idx, dataUrl);
        if (poseGuideEnabled && modePoses.length > 0) {
          setPoseIndex((i) => (i + 1) % modePoses.length);
        }
      }
      if (idx < template.slotCount - 1) {
        await new Promise((r) => setTimeout(r, 850));
      }
    }
    if (btsEnabled) {
      window.setTimeout(() => stopBtsRecording(), 450);
    }
    setIsAutoShooting(false);
  };

  const handleCancelAuto = () => {
    autoAbortRef.current = true;
    setCountdown(null);
    setIsAutoShooting(false);
    stopBtsRecording();
  };

  const readFileAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image'));
      reader.readAsDataURL(file);
    });

  const handleMultiFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (files.length === 0) return;
    const urls = await Promise.all(
      files.slice(0, template.slotCount).map(readFileAsDataUrl)
    );
    onBulkUpload(urls);
    e.target.value = '';
  };

  const handleSingleSlotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await readFileAsDataUrl(file);
    onCaptureSlot(uploadTargetIndex, url);
    e.target.value = '';
  };

  const handleLoadDemoClick = async () => {
    setDemoLoading(true);
    try {
      await onLoadDemo();
    } finally {
      setDemoLoading(false);
    }
  };

  const filledCount = photos.slice(0, template.slotCount).filter(Boolean).length;
  const allFilled = filledCount === template.slotCount;
  const currentLensObj = CAMERA_LENSES.find((l) => l.id === activeLens);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Left: Main Camera Viewfinder with Snapchat-style Lens Carousel */}
      <div className="lg:col-span-7 bg-white/95 backdrop-blur-xs rounded-2xl border border-[#EBDDD7] p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(190,18,60,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#23191B]">
              Booth Camera
            </h2>
            <p className="text-sm text-[#6E5E61]">
              Slot {targetSlot + 1} of {template.slotCount} · {currentLensObj?.name} Lens · {activeFilter.name}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Segmented timer selector */}
            <div
              className="flex items-center gap-1 p-1 bg-[#F5EFEA] rounded-lg"
              role="group"
              aria-label="Countdown timer"
            >
              {([0, 3, 5, 10] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setTimerSeconds(sec)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    timerSeconds === sec
                      ? 'bg-white text-[#23191B] shadow-xs'
                      : 'text-[#6E5E61] hover:text-[#23191B]'
                  }`}
                >
                  {sec === 0 ? 'No Timer' : `${sec}s`}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPoseGuideEnabled((p) => !p)}
              title="Toggle pose silhouette guide"
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                poseGuideEnabled
                  ? 'border-[#F43F5E]/30 bg-[#FFF1F2] text-[#BE123C]'
                  : 'border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B]'
              }`}
              aria-label="Toggle pose guide"
            >
              <UserRound className="w-3.5 h-3.5" />
              Pose Guide
            </button>

            {btsSupported && (
              <button
                type="button"
                onClick={() => setBtsEnabled((b) => !b)}
                title={
                  btsEnabled
                    ? 'Auto-record behind-the-scenes video during Auto-Shoot'
                    : 'Turn on BTS video recording'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  btsEnabled
                    ? 'border-[#F43F5E]/30 bg-[#FFF1F2] text-[#BE123C]'
                    : 'border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B]'
                }`}
                aria-label="Toggle BTS video auto-recording"
              >
                <Video className="w-3.5 h-3.5" />
                BTS Video
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowGrid((g) => !g)}
              title="Framing grid overlay"
              className={`p-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                showGrid
                  ? 'border-[#F43F5E]/30 bg-[#FFF1F2] text-[#BE123C]'
                  : 'border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B]'
              }`}
              aria-label="Toggle framing grid"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setRingLightOn((r) => !r)}
              title={ringLightOn ? 'Ring light on' : 'Ring light off'}
              className={`p-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                ringLightOn
                  ? 'border-[#F59E0B]/40 bg-[#FEF3C7] text-[#B45309]'
                  : 'border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B]'
              }`}
              aria-label="Toggle studio ring light"
            >
              <Sun className="w-4 h-4" />
            </button>

            {ringLightOn && (
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#F5EFEA]"
                role="group"
                aria-label="Ring light color"
              >
                {(
                  [
                    { id: 'blush', hex: '#FFE4E6', label: 'Blush pink ring light' },
                    { id: 'peach', hex: '#FFEDD5', label: 'Warm peach ring light' },
                    { id: 'white', hex: '#FFFFFF', label: 'Studio white ring light' },
                    { id: 'lilac', hex: '#F3E8FF', label: 'Dreamy lilac ring light' },
                  ] as const
                ).map((tint) => (
                  <button
                    key={tint.id}
                    type="button"
                    onClick={() => setRingLightColor(tint.id)}
                    title={tint.label}
                    aria-label={tint.label}
                    style={{ backgroundColor: tint.hex }}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      ringLightColor === tint.id
                        ? 'scale-110 ring-2 ring-[#E11D48] border-black/25'
                        : 'border-black/15 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMirrored((m) => !m)}
              title={mirrored ? 'Mirror mode on' : 'Mirror mode off'}
              className={`p-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                mirrored
                  ? 'border-[#F43F5E]/30 bg-[#FFF1F2] text-[#BE123C]'
                  : 'border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B]'
              }`}
              aria-label="Toggle mirror camera"
            >
              <FlipHorizontal2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              title={soundEnabled ? 'Mute shutter sound' : 'Unmute shutter sound'}
              className="p-2 rounded-lg border border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B] transition-colors cursor-pointer shrink-0"
              aria-label={soundEnabled ? 'Mute shutter sound' : 'Unmute shutter sound'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Viewfinder Container */}
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#23191B] transition-all ${
            ringLightOn
              ? ringLightColor === 'peach'
                ? 'ring-8 ring-[#FFF7ED] border-4 border-[#FFEDD5] shadow-[0_0_40px_rgba(255,237,213,0.95)]'
                : ringLightColor === 'white'
                  ? 'ring-8 ring-white border-4 border-[#F8FAFC] shadow-[0_0_40px_rgba(255,255,255,0.95)]'
                  : ringLightColor === 'lilac'
                    ? 'ring-8 ring-[#FAF5FF] border-4 border-[#F3E8FF] shadow-[0_0_40px_rgba(243,232,255,0.95)]'
                    : 'ring-8 ring-[#FFF1F2] border-4 border-[#FFE4E6] shadow-[0_0_40px_rgba(255,228,230,0.95)]'
              : 'border border-[#E8DFD8]'
          }`}
        >
          {cameraState === 'ready' ? (
            <>
              <PhotoBackdropFrame photoBg={photoBg} shape={bgShape}>
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  style={{
                    filter:
                      [
                        activeFilter.cssFilter === 'none' ? '' : activeFilter.cssFilter,
                        exposureLevel === 1
                          ? 'brightness(1.1)'
                          : exposureLevel === 2
                            ? 'brightness(1.2) contrast(1.04)'
                            : '',
                        softGlow > 0
                          ? `brightness(${(1 + softGlow * 0.0014).toFixed(3)}) contrast(${(1 - softGlow * 0.0012).toFixed(3)}) saturate(${(1 + softGlow * 0.001).toFixed(3)})`
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ') || undefined,
                    transform: `${mirrored ? 'scaleX(-1) ' : ''}scale(${cameraZoom})`,
                  }}
                  className="w-full h-full object-cover transition-[filter,transform] duration-150"
                />
                {softGlow > 0 && (
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundColor: '#FFF1F2',
                      opacity: Math.min(0.32, softGlow * 0.0032),
                      mixBlendMode: 'soft-light',
                    }}
                  />
                )}
                {activeFilter.tintColor && (
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundColor: activeFilter.tintColor,
                      opacity: activeFilter.tintOpacity ?? 0.25,
                      mixBlendMode:
                        (activeFilter.tintBlend as React.CSSProperties['mixBlendMode']) ||
                        'soft-light',
                    }}
                  />
                )}
              </PhotoBackdropFrame>

              {/* Pose Guide Silhouette & Rule-of-Thirds Overlay */}
              <PoseGuideOverlay
                pose={poseGuideEnabled ? currentPose : null}
                showGrid={showGrid}
              />

              {/* Live Snapchat-style AR Lens Overlay */}
              <CameraLensOverlay lensId={activeLens} />

              {/* Pose Prompt Top Scrim */}
              {poseGuideEnabled && currentPose && (
                <div className="pointer-events-none absolute inset-x-0 top-0 p-3 bg-gradient-to-b from-black/65 via-black/25 to-transparent flex items-center justify-between gap-2 z-20">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      {poseMode === 'duo' ? 'Besties Pose' : 'Solo Pose'} · {currentPose.title}
                    </div>
                    <div className="text-[11px] text-white/85 truncate">
                      {currentPose.tip}
                    </div>
                  </div>
                </div>
              )}

              {/* Snapchat-style Circular Lens Carousel overlaid at bottom of viewfinder */}
              <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-3 bg-gradient-to-t from-black/65 via-black/25 to-transparent flex flex-col items-center gap-2 z-20">
                <div className="flex items-center gap-2.5 overflow-x-auto max-w-full px-2 py-1 studio-scroll">
                  {CAMERA_LENSES.map((lens) => {
                    const isSelected = activeLens === lens.id;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setActiveLens(lens.id)}
                        title={`${lens.name} lens`}
                        aria-label={`${lens.name} camera lens`}
                        className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group"
                      >
                        <span
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${
                            isSelected
                              ? 'bg-white scale-110 ring-3 ring-[#E11D48] shadow-md'
                              : 'bg-white/85 hover:bg-white hover:scale-105'
                          }`}
                        >
                          <LensThumbnailIcon lensId={lens.id} />
                        </span>
                        <span
                          className={`text-[10px] font-medium whitespace-nowrap drop-shadow-xs ${
                            isSelected ? 'text-white font-semibold' : 'text-white/80'
                          }`}
                        >
                          {lens.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#F7F1ED]">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E8DFD8] flex items-center justify-center mb-4 text-[#E11D48]">
                <Camera className="w-7 h-7" />
              </div>
              <h3 className="text-base font-semibold text-[#23191B] mb-1.5">
                {cameraState === 'requesting'
                  ? 'Connecting your camera…'
                  : 'Ready to pose?'}
              </h3>
              <p className="text-sm text-[#6E5E61] max-w-sm mb-5">
                {cameraState === 'requesting'
                  ? 'Please allow camera access in your browser prompt.'
                  : cameraError ||
                    'Start your webcam, upload favorite pictures, or try our sample studio portraits.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#23191B] text-white text-sm font-medium hover:bg-[#3A2B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retry Camera
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E8DFD8] text-[#23191B] text-sm font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  Upload Photos
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemoClick}
                  disabled={demoLoading}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E11D48] text-white text-sm font-medium hover:bg-[#BE123C] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" />
                  {demoLoading ? 'Loading…' : 'Use Demo Portraits'}
                </button>
              </div>
            </div>
          )}

          {/* Live BTS Recording Indicator */}
          {isRecordingBts && (
            <div className="pointer-events-none absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#23191B]/80 text-white text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#F43F5E] animate-pulse" />
              REC BTS
            </div>
          )}

          {/* Countdown overlay */}
          {countdown !== null && (
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center z-30">
              <span className="font-display text-7xl sm:text-8xl font-bold text-white drop-shadow-md tabular-nums">
                {countdown}
              </span>
            </div>
          )}

          {/* Shutter flash */}
          {flashActive && (
            <div className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 z-40" />
          )}
        </div>

        {/* Pose Guide & Beauty Glow Control Bar */}
        <div className="mt-4 pt-3.5 border-t border-[#EFE7E1] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#F5EFEA] rounded-lg">
              {(['solo', 'duo'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setPoseMode(m);
                    setPoseIndex(0);
                    setPoseGuideEnabled(true);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    poseMode === m && poseGuideEnabled
                      ? 'bg-white text-[#23191B] shadow-xs'
                      : 'text-[#6E5E61] hover:text-[#23191B]'
                  }`}
                >
                  {m === 'solo' ? 'Solo Poses' : 'Besties / Duo'}
                </button>
              ))}
            </div>

            {poseGuideEnabled && currentPose && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setPoseIndex((i) => (i - 1 + modePoses.length) % modePoses.length)
                  }
                  aria-label="Previous pose"
                  className="p-1.5 rounded-lg border border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-xs font-medium text-[#23191B] whitespace-nowrap">
                  {currentPose.title}
                </span>
                <button
                  type="button"
                  onClick={() => setPoseIndex((i) => (i + 1) % modePoses.length)}
                  aria-label="Next pose"
                  className="p-1.5 rounded-lg border border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#23191B] cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPoseIndex((i) => (i + 1 + Math.floor(Math.random() * (modePoses.length - 1))) % modePoses.length)
                  }
                  title="Shuffle pose idea"
                  aria-label="Shuffle pose idea"
                  className="p-1.5 rounded-lg border border-[#E8DFD8] bg-white text-[#6E5E61] hover:text-[#E11D48] cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Live Camera Zoom */}
            <div
              className="flex items-center gap-0.5 p-0.5 bg-[#F5EFEA] rounded-lg"
              role="group"
              aria-label="Camera zoom"
            >
              {([1, 1.25, 1.5, 2] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setCameraZoom(z)}
                  className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    cameraZoom === z
                      ? 'bg-white text-[#23191B] shadow-xs'
                      : 'text-[#6E5E61] hover:text-[#23191B]'
                  }`}
                >
                  {z}×
                </button>
              ))}
            </div>

            {/* Camera Exposure Boost */}
            <div
              className="flex items-center gap-0.5 p-0.5 bg-[#F5EFEA] rounded-lg"
              role="group"
              aria-label="Exposure brightness"
            >
              {(
                [
                  { id: 0, label: 'Natural' },
                  { id: 1, label: '+Bright' },
                  { id: 2, label: 'Studio' },
                ] as const
              ).map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setExposureLevel(exp.id)}
                  className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    exposureLevel === exp.id
                      ? 'bg-white text-[#BE123C] shadow-xs'
                      : 'text-[#6E5E61] hover:text-[#23191B]'
                  }`}
                >
                  {exp.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="booth-soft-glow" className="text-xs font-medium text-[#6E5E61] whitespace-nowrap">
                Soft Glow
              </label>
              <input
                id="booth-soft-glow"
                type="range"
                min={0}
                max={100}
                step={5}
                value={softGlow}
                onChange={(e) => onChangeSoftGlow(parseInt(e.target.value, 10))}
                className="w-20 accent-[#E11D48] cursor-pointer"
              />
              <span className="text-[11px] font-mono text-[#6E5E61] tabular-nums w-8 text-right">
                {softGlow}%
              </span>
            </div>
          </div>
        </div>

        {/* Consolidated Live Filters & Photo Backdrops Drawer */}
        <div className="mt-3.5 pt-3.5 border-t border-[#EFE7E1] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex items-center gap-1 p-1 bg-[#F7EEEC] rounded-xl"
              role="tablist"
              aria-label="Live booth effects"
            >
              <button
                type="button"
                role="tab"
                aria-selected={liveTrayTab === 'filters'}
                onClick={() => setLiveTrayTab('filters')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  liveTrayTab === 'filters'
                    ? 'bg-white text-[#23191B] shadow-xs'
                    : 'text-[#6E5E61] hover:text-[#23191B]'
                }`}
              >
                Live Filters
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={liveTrayTab === 'backgrounds'}
                onClick={() => setLiveTrayTab('backgrounds')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  liveTrayTab === 'backgrounds'
                    ? 'bg-white text-[#23191B] shadow-xs'
                    : 'text-[#6E5E61] hover:text-[#23191B]'
                }`}
              >
                Photo Backdrops
              </button>
            </div>

            <span className="text-xs text-[#6E5E61]">
              {liveTrayTab === 'filters'
                ? `Active: ${activeFilter.name}`
                : bgShape === 'none' || !photoBg
                  ? 'Full frame (pick a cutout shape)'
                  : `${photoBg.name} · ${bgShape}`}
            </span>
          </div>

          {liveTrayTab === 'filters' ? (
            <div className="space-y-2">
              <div className="flex items-center gap-1 p-0.5 bg-[#F5EFEA] rounded-lg overflow-x-auto max-w-full studio-scroll">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'pastel', label: 'Pastel' },
                    { id: 'fruit', label: 'Fruit' },
                    { id: 'film', label: 'Film' },
                    { id: 'dreamy', label: 'Dreamy' },
                    { id: 'pop', label: 'Pop' },
                    { id: 'mono', label: 'Mono' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFilterCat(cat.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterCat === cat.id
                        ? 'bg-white text-[#23191B] shadow-xs'
                        : 'text-[#6E5E61] hover:text-[#23191B]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 studio-scroll">
                {(filterCat === 'all'
                  ? PHOTO_FILTERS
                  : PHOTO_FILTERS.filter((f) => f.category === filterCat)
                ).map((f) => {
                  const active = activeFilter.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSelectFilter(f)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]'
                          : 'border-[#E8DFD8] bg-[#FCF9F7] text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ background: f.previewBg }}
                      />
                      {f.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 p-0.5 bg-[#F5EFEA] rounded-lg overflow-x-auto max-w-full studio-scroll">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'coquette', label: 'Coquette' },
                      { id: 'floral', label: 'Lilies' },
                      { id: 'studio', label: 'Studio' },
                      { id: 'dreamy', label: 'Dreamy' },
                      { id: 'retro', label: 'Y2K' },
                      { id: 'editorial', label: 'Paper' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setBgCat(cat.id)}
                      className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bgCat === cat.id
                          ? 'bg-white text-[#23191B] shadow-xs'
                          : 'text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-0.5 bg-[#F5EFEA] rounded-lg overflow-x-auto max-w-full studio-scroll">
                  {(
                    [
                      { id: 'none', label: 'Full' },
                      { id: 'halo', label: 'Halo' },
                      { id: 'arch', label: 'Arch' },
                      { id: 'oval', label: 'Oval' },
                      { id: 'heart', label: 'Heart' },
                      { id: 'curtain', label: 'Curtain' },
                      { id: 'polaroid-mat', label: 'Mat' },
                    ] as const
                  ).map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => onSelectBgShape(sh.id)}
                      className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bgShape === sh.id
                          ? 'bg-white text-[#BE123C] shadow-xs'
                          : 'text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const pool =
                        bgCat === 'all'
                          ? PHOTO_BACKGROUNDS
                          : PHOTO_BACKGROUNDS.filter((b) => b.category === bgCat);
                      const pick = pool[Math.floor(Math.random() * pool.length)];
                      if (pick) {
                        onSelectPhotoBg(pick);
                        if (bgShape === 'none') onSelectBgShape('arch');
                      }
                    }}
                    title="Random backdrop"
                    aria-label="Random backdrop"
                    className="p-1.5 rounded-md text-[#6E5E61] hover:text-[#E11D48] transition-colors shrink-0 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 studio-scroll">
                {(bgCat === 'all'
                  ? PHOTO_BACKGROUNDS
                  : PHOTO_BACKGROUNDS.filter((b) => b.category === bgCat)
                ).map((bg) => {
                  const active = bgShape !== 'none' && photoBg?.id === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => {
                        onSelectPhotoBg(bg);
                        if (bgShape === 'none') onSelectBgShape('arch');
                      }}
                      className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'border-[#E11D48] bg-[#FFF1F2] text-[#BE123C]'
                          : 'border-[#E8DFD8] bg-[#FCF9F7] text-[#6E5E61] hover:text-[#23191B]'
                      }`}
                    >
                      <span
                        className="relative w-4 h-4 rounded-md border border-black/15 shrink-0 overflow-hidden"
                        style={{ background: getPhotoBackgroundCss(bg) }}
                      >
                        <PatternSvgLayer
                          width={40}
                          height={40}
                          patternType={bg.patternType}
                          patternColor={bg.patternColor}
                          accentColor={bg.accentColor}
                        />
                      </span>
                      {bg.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Camera Action Bar */}
        <div className="mt-4 pt-4 border-t border-[#EFE7E1] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {isAutoShooting ? (
              <button
                type="button"
                onClick={handleCancelAuto}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#23191B] text-white text-sm font-medium hover:bg-[#3A2B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Stop Sequence
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleSingleSnap}
                  disabled={cameraState !== 'ready' || countdown !== null}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E11D48] text-white text-sm font-semibold hover:bg-[#BE123C] transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  {photos[targetSlot]
                    ? `Retake Slot ${targetSlot + 1}`
                    : `Snap Shot ${targetSlot + 1}`}
                </button>

                {template.slotCount > 1 && (
                  <button
                    type="button"
                    onClick={handleAutoShootSequence}
                    disabled={cameraState !== 'ready' || countdown !== null}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-sm font-medium hover:bg-[#FFE4E6] transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Auto-Shoot ({template.slotCount})
                  </button>
                )}

                {btsSupported && (
                  <button
                    type="button"
                    onClick={() =>
                      isRecordingBts ? stopBtsRecording() : startBtsRecording()
                    }
                    disabled={cameraState !== 'ready' || countdown !== null}
                    title="Record a standalone Behind-The-Scenes video clip"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer ${
                      isRecordingBts
                        ? 'bg-[#23191B] border-[#23191B] text-white hover:bg-[#3A2B2E]'
                        : 'bg-white border-[#E8DFD8] text-[#23191B] hover:bg-[#FBF4F2]'
                    }`}
                  >
                    {isRecordingBts ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current text-[#FDA4AF]" />
                        Stop BTS
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4 text-[#E11D48]" />
                        Rec BTS
                      </>
                    )}
                  </button>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleMultiFileChange}
              className="hidden"
            />
            <input
              ref={singleSlotInputRef}
              type="file"
              accept="image/*"
              onChange={handleSingleSlotUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-sm font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Upload
            </button>
            <button
              type="button"
              onClick={handleLoadDemoClick}
              disabled={demoLoading}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#E8DFD8] bg-white text-[#23191B] text-sm font-medium hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Images className="w-4 h-4" />
              {demoLoading ? 'Loading…' : 'Demo Shots'}
            </button>
          </div>
        </div>
      </div>

      {/* Right: Photo Slots Tray */}
      <div className="lg:col-span-5 bg-white/95 backdrop-blur-xs rounded-2xl border border-[#EBDDD7] p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(190,18,60,0.12)]">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#23191B]">
              Your Film Roll
            </h2>
            <p className="text-sm text-[#6E5E61] tabular-nums">
              {filledCount} of {template.slotCount} frames captured
            </p>
          </div>

          {filledCount > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {filledCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onShuffleSlots}
                    title="Shuffle photo order"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8DFD8] bg-[#FCF9F7] text-xs font-medium text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Shuffle className="w-3 h-3" />
                    Shuffle
                  </button>
                  <button
                    type="button"
                    onClick={onReverseSlots}
                    title="Reverse frame order"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8DFD8] bg-[#FCF9F7] text-xs font-medium text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowUpDown className="w-3 h-3" />
                    Reverse
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onFlipAllSlots}
                title="Mirror all captured frames"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8DFD8] bg-[#FCF9F7] text-xs font-medium text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FlipHorizontal2 className="w-3 h-3" />
                Mirror All
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6E5E61] hover:text-[#BE123C] hover:bg-[#FFF1F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Roll
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {Array.from({ length: template.slotCount }).map((_, idx) => {
            const photo = photos[idx];
            const isSelected = targetSlot === idx;
            return (
              <div
                key={idx}
                className={`group relative rounded-xl overflow-hidden border transition-all ${
                  isSelected
                    ? 'border-[#E11D48] ring-2 ring-[#E11D48]/15'
                    : 'border-[#E8DFD8] hover:border-[#D4C5BC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setTargetSlot(idx)}
                  className="w-full aspect-[4/3] block bg-[#F7F1ED] relative overflow-hidden cursor-pointer text-left"
                >
                  {photo ? (
                    <PhotoBackdropFrame photoBg={photoBg} shape={bgShape}>
                      <img
                        src={photo}
                        alt={`Captured pose ${idx + 1}`}
                        className="w-full h-full object-cover"
                        style={{
                          filter:
                            [
                              activeFilter.cssFilter === 'none' ? '' : activeFilter.cssFilter,
                              softGlow > 0
                                ? `brightness(${(1 + softGlow * 0.0014).toFixed(3)}) contrast(${(1 - softGlow * 0.0012).toFixed(3)}) saturate(${(1 + softGlow * 0.001).toFixed(3)})`
                                : '',
                            ]
                              .filter(Boolean)
                              .join(' ') || undefined,
                        }}
                      />
                      {softGlow > 0 && (
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            backgroundColor: '#FFF1F2',
                            opacity: Math.min(0.32, softGlow * 0.0032),
                            mixBlendMode: 'soft-light',
                          }}
                        />
                      )}
                      {activeFilter.tintColor && (
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            backgroundColor: activeFilter.tintColor,
                            opacity: activeFilter.tintOpacity ?? 0.25,
                            mixBlendMode:
                              (activeFilter.tintBlend as React.CSSProperties['mixBlendMode']) ||
                              'soft-light',
                          }}
                        />
                      )}
                    </PhotoBackdropFrame>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-3 text-[#8B797C]">
                      <span className="font-display text-lg font-semibold tabular-nums mb-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-xs">
                        {isSelected ? 'Ready to snap' : 'Click to select'}
                      </span>
                    </div>
                  )}
                </button>

                {/* Slot corner controls */}
                <div className="flex items-center justify-between px-2.5 py-2 bg-white border-t border-[#F1EAE5] text-xs">
                  <span className="font-medium text-[#23191B] tabular-nums">
                    Frame {idx + 1}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {photo && (
                      <button
                        type="button"
                        onClick={() => onFlipSlot(idx)}
                        title="Mirror this frame"
                        className="p-1.5 rounded-md text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors cursor-pointer"
                        aria-label={`Mirror frame ${idx + 1}`}
                      >
                        <FlipHorizontal2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {template.slotCount > 1 && photo && (
                      <button
                        type="button"
                        onClick={() =>
                          onSwapSlots(idx, (idx + 1) % template.slotCount)
                        }
                        title={`Swap with Frame ${((idx + 1) % template.slotCount) + 1}`}
                        className="p-1.5 rounded-md text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors cursor-pointer"
                        aria-label={`Swap frame ${idx + 1} with next frame`}
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setUploadTargetIndex(idx);
                        singleSlotInputRef.current?.click();
                      }}
                      title="Upload photo to this frame"
                      className="p-1.5 rounded-md text-[#6E5E61] hover:text-[#23191B] hover:bg-[#F5EFEA] transition-colors cursor-pointer"
                      aria-label={`Upload photo for frame ${idx + 1}`}
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                    </button>
                    {photo && (
                      <button
                        type="button"
                        onClick={() => onClearSlot(idx)}
                        title="Remove photo"
                        className="p-1.5 rounded-md text-[#6E5E61] hover:text-[#BE123C] hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                        aria-label={`Clear frame ${idx + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BTS Video Clip Drawer */}
        {btsVideoUrl && (
          <div className="mt-5 p-3.5 rounded-xl bg-[#FFF7F8] border border-[#FECDD3] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#BE123C]">
                <Video className="w-4 h-4" />
                <span>Behind-The-Scenes Clip Ready</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setBtsPlayerOpen((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD8] text-xs font-medium text-[#23191B] hover:bg-[#FBF4F2] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  {btsPlayerOpen ? 'Hide' : 'Watch'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerVideoDownload(
                      btsVideoUrl,
                      `mochisnap-bts-${Date.now()}.${btsVideoExt}`
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E11D48] text-white text-xs font-semibold hover:bg-[#BE123C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  Save Video
                </button>
              </div>
            </div>
            {btsPlayerOpen && (
              <video
                src={btsVideoUrl}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-[4/3] rounded-lg bg-[#23191B] object-cover"
              />
            )}
          </div>
        )}

        {/* Proceed CTA */}
        <div className="mt-6 pt-5 border-t border-[#EFE7E1] flex items-center justify-between gap-4">
          <div className="text-xs text-[#6E5E61]">
            {allFilled
              ? 'All frames ready for stickers & templates'
              : 'Snap or upload photos to start decorating'}
          </div>
          <button
            type="button"
            onClick={onProceedToDesign}
            disabled={filledCount === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#23191B] text-white text-sm font-semibold hover:bg-[#3A2B2E] transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Style & Decorate
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
