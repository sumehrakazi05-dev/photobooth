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
    <div
      className="pointer-events-none absolute inset-0 z-20"
      style={{
        transform: 'translate3d(0, 0, 0)',
        WebkitTransform: 'translate3d(0, 0, 0)',
      }}
    >
      {/* Subtle rule-of-thirds framing grid */}
      {showGrid && (
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-55"
        >
          <line x1="266.7" y1="0" x2="266.7" y2="600" stroke="#FFF8EF" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="533.3" y1="0" x2="533.3" y2="600" stroke="#FFF8EF" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="200" x2="800" y2="200" stroke="#FFF8EF" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="400" x2="800" y2="400" stroke="#FFF8EF" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      )}

      {/* Dual-layer dashed silhouette pose guide — crisp & glitch-free on iOS Safari */}
      {pose && (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-40"
            style={{
              filter: 'brightness(0)',
              transform: 'translate3d(0, 1.5px, 0)',
            }}
            dangerouslySetInnerHTML={{ __html: pose.svgInner }}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 w-full h-full opacity-92"
            dangerouslySetInnerHTML={{ __html: pose.svgInner }}
          />
        </>
      )}
    </div>
  );
};
