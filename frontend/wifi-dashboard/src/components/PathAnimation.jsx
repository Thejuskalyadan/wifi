import { useEffect, useRef } from 'react';
import { animate, createDrawable, stagger, onScroll } from 'animejs';

/**
 * PathAnimation
 * A detailed SVG illustration of a WiFi router + radiating signal arcs.
 * Each path is wrapped with createDrawable and drawn stroke-by-stroke
 * in sync with the user's scroll position.
 */
export default function PathAnimation() {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const paths = svgRef.current.querySelectorAll('[data-drawable]');

    paths.forEach((path) => {
      const drawable = createDrawable(path);
      animate(drawable, {
        draw: ['0 0', '0 1', '1 1'],
        delay: stagger(60),
        ease: 'inOut(3)',
        duration: 2000,
        autoplay: onScroll({ sync: true }),
      });
    });
  }, []);

  return (
    <div className="path-animation-container">
      <p
        style={{
          textAlign: 'center',
          fontSize: '0.72rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          marginBottom: '1.25rem',
        }}
      >
        Scroll to reveal the network ↓
      </p>

      <svg
        ref={svgRef}
        className="path-svg"
        viewBox="0 0 520 380"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="WiFi router illustration"
      >
        <defs>
          {/* Main gradient — cyan → violet */}
          <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#00d4ff" />
            <stop offset="55%"  stopColor="#6c63ff" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.85" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── Shared style shorthand ─────────────────────────────
            All paths use stroke="url(#pathGrad)" fill="none"      */}

        {/* ─────────────────────────────────────────────────────── */}
        {/* 1. Router body — rounded rectangle                      */}
        {/* ─────────────────────────────────────────────────────── */}
        <rect
          data-drawable
          x="140" y="260" width="240" height="68" rx="14" ry="14"
          fill="none"
          stroke="url(#pathGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* 2. Router face detail — horizontal vent lines */}
        <line data-drawable x1="168" y1="282" x2="352" y2="282"
          stroke="url(#pathGrad)" strokeWidth="2" strokeLinecap="round"
          strokeOpacity="0.6" filter="url(#glow)" />
        <line data-drawable x1="168" y1="294" x2="352" y2="294"
          stroke="url(#pathGrad)" strokeWidth="2" strokeLinecap="round"
          strokeOpacity="0.6" filter="url(#glow)" />
        <line data-drawable x1="168" y1="306" x2="352" y2="306"
          stroke="url(#pathGrad)" strokeWidth="2" strokeLinecap="round"
          strokeOpacity="0.6" filter="url(#glow)" />

        {/* 3. LED indicators (small circles) */}
        <circle data-drawable cx="370" cy="280" r="5"
          fill="none" stroke="#00e5a0" strokeWidth="2.5"
          filter="url(#glow)" />
        <circle data-drawable cx="385" cy="280" r="5"
          fill="none" stroke="#00d4ff" strokeWidth="2.5"
          filter="url(#glow)" />
        <circle data-drawable cx="370" cy="296" r="5"
          fill="none" stroke="#6c63ff" strokeWidth="2.5"
          filter="url(#glow)" />
        <circle data-drawable cx="385" cy="296" r="5"
          fill="none" stroke="#a855f7" strokeWidth="2.5"
          filter="url(#glow)" />

        {/* 4. Left antenna */}
        <path data-drawable
          d="M 185 260 L 185 220 Q 185 205 172 200 L 172 168"
          fill="none" stroke="url(#pathGrad)" strokeWidth="3"
          strokeLinecap="round" filter="url(#glow)" />
        {/* Antenna tip left */}
        <circle data-drawable cx="172" cy="164" r="5"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          filter="url(#glow)" />

        {/* 5. Right antenna */}
        <path data-drawable
          d="M 335 260 L 335 220 Q 335 205 348 200 L 348 168"
          fill="none" stroke="url(#pathGrad)" strokeWidth="3"
          strokeLinecap="round" filter="url(#glow)" />
        {/* Antenna tip right */}
        <circle data-drawable cx="348" cy="164" r="5"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          filter="url(#glow)" />

        {/* 6. Center thin antenna (main) */}
        <line data-drawable x1="260" y1="260" x2="260" y2="192"
          stroke="url(#pathGrad)" strokeWidth="3.5" strokeLinecap="round"
          filter="url(#glow)" />
        {/* Center antenna tip */}
        <circle data-drawable cx="260" cy="188" r="6"
          fill="none" stroke="url(#pathGrad)" strokeWidth="3"
          filter="url(#glow)" />

        {/* ─────────────────────────────────────────────────────── */}
        {/* WiFi signal arcs — smallest to largest                  */}
        {/* ─────────────────────────────────────────────────────── */}

        {/* Arc 1 — smallest (innermost) */}
        <path data-drawable
          d="M 224 162 A 40 40 0 0 1 296 162"
          fill="none" stroke="url(#pathGrad)" strokeWidth="4"
          strokeLinecap="round" filter="url(#glow)" />

        {/* Arc 2 */}
        <path data-drawable
          d="M 204 140 A 64 64 0 0 1 316 140"
          fill="none" stroke="url(#pathGrad)" strokeWidth="3.5"
          strokeLinecap="round" strokeOpacity="0.88" filter="url(#glow)" />

        {/* Arc 3 */}
        <path data-drawable
          d="M 180 116 A 90 90 0 0 1 340 116"
          fill="none" stroke="url(#pathGrad)" strokeWidth="3"
          strokeLinecap="round" strokeOpacity="0.75" filter="url(#glow)" />

        {/* Arc 4 — largest (outermost) */}
        <path data-drawable
          d="M 154 90 A 118 118 0 0 1 366 90"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          strokeLinecap="round" strokeOpacity="0.55" filter="url(#glow)" />

        {/* Arc 5 — outermost ambient */}
        <path data-drawable
          d="M 124 62 A 148 148 0 0 1 396 62"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2"
          strokeLinecap="round" strokeOpacity="0.32" filter="url(#glow)" />

        {/* ─────────────────────────────────────────────────────── */}
        {/* Network topology lines — 3 connected client nodes       */}
        {/* ─────────────────────────────────────────────────────── */}

        {/* Connection line: router → left client */}
        <line data-drawable x1="172" y1="164" x2="60" y2="130"
          stroke="url(#pathGrad)" strokeWidth="1.8" strokeDasharray="5 4"
          strokeOpacity="0.5" filter="url(#glow)" />
        {/* Left client node */}
        <circle data-drawable cx="52" cy="126" r="12"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          filter="url(#glow)" />
        <line data-drawable x1="44" y1="126" x2="60" y2="126"
          stroke="url(#pathGrad)" strokeWidth="2" strokeOpacity="0.7" />
        <line data-drawable x1="52" y1="118" x2="52" y2="134"
          stroke="url(#pathGrad)" strokeWidth="2" strokeOpacity="0.7" />

        {/* Connection line: router → right client */}
        <line data-drawable x1="348" y1="164" x2="460" y2="130"
          stroke="url(#pathGrad)" strokeWidth="1.8" strokeDasharray="5 4"
          strokeOpacity="0.5" filter="url(#glow)" />
        {/* Right client node */}
        <circle data-drawable cx="468" cy="126" r="12"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          filter="url(#glow)" />
        <line data-drawable x1="460" y1="126" x2="476" y2="126"
          stroke="url(#pathGrad)" strokeWidth="2" strokeOpacity="0.7" />
        <line data-drawable x1="468" y1="118" x2="468" y2="134"
          stroke="url(#pathGrad)" strokeWidth="2" strokeOpacity="0.7" />

        {/* Connection line: router → bottom client */}
        <line data-drawable x1="260" y1="328" x2="260" y2="370"
          stroke="url(#pathGrad)" strokeWidth="1.8" strokeDasharray="5 4"
          strokeOpacity="0.5" filter="url(#glow)" />
        {/* Bottom client node */}
        <circle data-drawable cx="260" cy="370" r="0"  /* drawn via the path below */ />
        <rect data-drawable x="240" y="358" width="40" height="22" rx="6"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2.5"
          strokeOpacity="0.75" filter="url(#glow)" />
        {/* tiny screen lines on the bottom node */}
        <line data-drawable x1="248" y1="365" x2="272" y2="365"
          stroke="url(#pathGrad)" strokeWidth="1.5" strokeOpacity="0.6" />
        <line data-drawable x1="248" y1="371" x2="264" y2="371"
          stroke="url(#pathGrad)" strokeWidth="1.5" strokeOpacity="0.6" />

        {/* Decorative corner brackets */}
        <path data-drawable d="M 30 350 L 30 370 L 50 370"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2"
          strokeLinecap="round" strokeOpacity="0.3" />
        <path data-drawable d="M 490 350 L 490 370 L 470 370"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2"
          strokeLinecap="round" strokeOpacity="0.3" />
        <path data-drawable d="M 30 30 L 30 10 L 50 10"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2"
          strokeLinecap="round" strokeOpacity="0.3" />
        <path data-drawable d="M 490 30 L 490 10 L 470 10"
          fill="none" stroke="url(#pathGrad)" strokeWidth="2"
          strokeLinecap="round" strokeOpacity="0.3" />
      </svg>
    </div>
  );
}
