'use client';

import { forwardRef } from 'react';

interface ScrollLineArtProps {
  className?: string;
}

/**
 * Symmetrical thin-line monoline botanical & tribal SVG artwork
 * depicting bamboo culms, triskelion spirals, leaves, and woven motifs.
 * Paths carry `.draw-path` for GSAP ScrollTrigger strokeDashoffset scrubbing.
 */
export const ScrollLineArt = forwardRef<SVGSVGElement, ScrollLineArtProps>(
  function ScrollLineArt({ className = '' }, ref) {
    return (
      <svg
        ref={ref}
        viewBox="0 0 1200 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        {/* Outer symmetrical architectural frame */}
        <path
          className="draw-path"
          d="M 60 80 L 60 680 M 1140 80 L 1140 680"
          stroke="#4E7257"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          className="draw-path"
          d="M 100 50 Q 600 10 1100 50 M 100 710 Q 600 750 1100 710"
          stroke="#4E7257"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Left bamboo culms & nodes */}
        <path
          className="draw-path"
          d="M 140 720 C 138 560, 148 400, 134 110"
          stroke="#6B9470"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          className="draw-path"
          d="M 124 580 L 154 578 M 126 440 L 156 438 M 122 300 L 152 298 M 120 180 L 150 178"
          stroke="#4E7257"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Left bamboo leaves */}
        <path
          className="draw-path"
          d="M 144 438 C 195 415, 225 385, 240 350 C 198 370, 168 402, 144 438 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />
        <path
          className="draw-path"
          d="M 140 298 C 185 270, 232 258, 270 264 C 228 292, 182 302, 140 298 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />
        <path
          className="draw-path"
          d="M 142 578 C 102 548, 88 518, 82 482 C 115 510, 132 542, 142 578 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />

        {/* Right mirrored bamboo culms & nodes */}
        <path
          className="draw-path"
          d="M 1060 720 C 1062 560, 1052 400, 1066 110"
          stroke="#6B9470"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          className="draw-path"
          d="M 1046 580 L 1076 578 M 1044 440 L 1074 438 M 1048 300 L 1078 298 M 1050 180 L 1080 178"
          stroke="#4E7257"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right bamboo leaves */}
        <path
          className="draw-path"
          d="M 1056 438 C 1005 415, 975 385, 960 350 C 1002 370, 1032 402, 1056 438 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />
        <path
          className="draw-path"
          d="M 1060 298 C 1015 270, 968 258, 930 264 C 972 292, 1018 302, 1060 298 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />
        <path
          className="draw-path"
          d="M 1058 578 C 1098 548, 1112 518, 1118 482 C 1085 510, 1068 542, 1058 578 Z"
          stroke="#4E7257"
          strokeWidth="1.1"
        />

        {/* Central sacred triskelion-inspired halo rings */}
        <circle
          className="draw-path"
          cx="600"
          cy="380"
          r="210"
          stroke="#4E7257"
          strokeWidth="1.0"
          strokeOpacity="0.55"
        />
        <circle
          className="draw-path"
          cx="600"
          cy="380"
          r="275"
          stroke="#4E7257"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />

        {/* Symmetrical woven botanical arches */}
        <path
          className="draw-path"
          d="M 240 660 C 310 520, 420 440, 600 440 C 780 440, 890 520, 960 660"
          stroke="#4E7257"
          strokeWidth="1.15"
        />
        <path
          className="draw-path"
          d="M 260 120 C 340 215, 445 270, 600 270 C 755 270, 860 215, 940 120"
          stroke="#4E7257"
          strokeWidth="1.15"
        />

        {/* Minimalist spiral motifs left & right echoing the Origins Tribe crest */}
        <path
          className="draw-path"
          d="M 300 380 C 300 356, 336 356, 336 380 C 336 410, 290 416, 286 382 C 282 342, 332 326, 358 352"
          stroke="#6B9470"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          className="draw-path"
          d="M 900 380 C 900 356, 864 356, 864 380 C 864 410, 910 416, 914 382 C 918 342, 868 326, 842 352"
          stroke="#6B9470"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Artisan woven cross ticks */}
        <path
          className="draw-path"
          d="M 600 105 L 600 160 M 600 600 L 600 655 M 215 380 L 265 380 M 935 380 L 985 380"
          stroke="#6B9470"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
);
