import React from 'react';
import { PoseGuideItem } from '../types/photobooth';

interface PoseGuideOverlayProps {
  pose: PoseGuideItem | null;
  showGrid?: boolean;
}

export const PoseGuideOverlay: React.FC<PoseGuideOverlayProps> = ({
  pose,
  showGrid = false,
}) => {
  if (!pose && !showGrid) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Subtle rule-of-thirds framing grid */}
      {showGrid && (
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-45"
        >
          <line x1="266.7" y1="0" x2="266.7" y2="600" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="533.3" y1="0" x2="533.3" y2="600" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="200" x2="800" y2="200" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="400" x2="800" y2="400" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      )}

      {/* Dashed silhouette pose guide */}
      {pose && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-75 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          dangerouslySetInnerHTML={{ __html: pose.svgInner }}
        />
      )}
    </div>
  );
};
