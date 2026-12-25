import { copyPngDataUrlToClipboard, triggerPngDownload } from './canvasExport';

export type SharePlatform = 'instagram' | 'snapchat' | 'whatsapp' | 'native';

export interface ShareOutcome {
  platform: SharePlatform;
  status: 'shared' | 'copied' | 'downloaded';
  message: string;
  externalUrl?: string;
  externalLabel?: string;
}

async function dataUrlToPngFile(dataUrl: string, filename: string): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return new File([blob], filename, { type: 'image/png' });
}

function getPlatformMeta(platform: SharePlatform, caption: string) {
  const shareText = encodeURIComponent(
    caption
      ? `${caption} — Made with KISS & CAPTURE`
      : 'Love at first flash! Check out my strip from KISS & CAPTURE 💋'
  );

  if (platform === 'instagram') {
    return {
      label: 'Instagram',
      externalUrl: 'https://www.instagram.com/',
      externalLabel: 'Open Instagram',
      copiedMsg:
        'Strip image copied! Open Instagram to paste in DMs or upload your saved PNG to Stories.',
      downloadedMsg:
        'Strip PNG saved! Upload it straight to Instagram Stories, Reels, or Feed.',
    };
  }
  if (platform === 'snapchat') {
    return {
      label: 'Snapchat',
      externalUrl: 'https://web.snapchat.com/',
      externalLabel: 'Open Snapchat',
      copiedMsg:
        'Strip image copied! Paste directly into Snapchat Web chat or share from Camera Roll.',
      downloadedMsg:
        'Strip PNG saved! Share it from Memories or Camera Roll onto Snapchat.',
    };
  }
  if (platform === 'whatsapp') {
    return {
      label: 'WhatsApp',
      externalUrl: `https://web.whatsapp.com/send?text=${shareText}`,
      externalLabel: 'Open WhatsApp',
      copiedMsg:
        'Strip image copied! Paste (Ctrl+V / Cmd+V) directly into any WhatsApp chat.',
      downloadedMsg:
        'Strip PNG saved! Attach it directly in your WhatsApp chat or Status.',
    };
  }
  return {
    label: 'Share',
    externalUrl: undefined,
    externalLabel: undefined,
    copiedMsg: 'Strip PNG copied to clipboard — ready to paste anywhere.',
    downloadedMsg: 'Strip PNG saved to your downloads folder.',
  };
}

export async function shareStripToPlatform(
  platform: SharePlatform,
  dataUrl: string,
  templateName: string,
  caption = ''
): Promise<ShareOutcome> {
  const filename = `kiss-and-capture-${Date.now()}.png`;
  const meta = getPlatformMeta(platform, caption);

  // Try native Web Share API with the PNG file first (works on mobile iOS/Android & supported desktop browsers)
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = await dataUrlToPngFile(dataUrl, filename);
      const shareData: ShareData = {
        title: `KISS & CAPTURE · ${templateName}`,
        text: caption || 'Love at first flash! Just snapped this strip in KISS & CAPTURE.',
        files: [file],
      };
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
        return {
          platform,
          status: 'shared',
          message: `Shared via ${meta.label}!`,
        };
      }
    } catch (err) {
      // If user dismissed native share dialog, do not force fallback download
      if (err instanceof DOMException && err.name === 'AbortError') {
        return {
          platform,
          status: 'shared',
          message: 'Share cancelled.',
        };
      }
    }
  }

  // Fallback for desktop / iframe: copy PNG to clipboard + provide direct platform link
  const copied = await copyPngDataUrlToClipboard(dataUrl);
  if (copied) {
    return {
      platform,
      status: 'copied',
      message: meta.copiedMsg,
      externalUrl: meta.externalUrl,
      externalLabel: meta.externalLabel,
    };
  }

  triggerPngDownload(dataUrl, filename);
  return {
    platform,
    status: 'downloaded',
    message: meta.downloadedMsg,
    externalUrl: meta.externalUrl,
    externalLabel: meta.externalLabel,
  };
}
