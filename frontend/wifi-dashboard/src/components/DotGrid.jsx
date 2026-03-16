import { useEffect, useRef } from 'react';
import { createTimeline, stagger } from 'animejs';

/**
 * DotGrid
 * 13×13 grid of dots animated with a staggered scale pulse
 * radiating outward from the center, using anime.js v4 createTimeline.
 */
export default function DotGrid() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const options = {
      grid: [13, 13],
      from: 'center',
    };

    // Build the repeating timeline
    const tl = createTimeline({ loop: true, alternate: true });

    tl.add(
      '.dot',
      {
        scale: stagger([1.1, 0.75], options),
        ease: 'inOutQuad',
        duration: 900,
      },
      stagger(200, options)
    );

    // Cleanup on unmount
    return () => tl.pause();
  }, []);

  const totalDots = 13 * 13;

  return (
    <section id="signal-grid" className="dot-grid-section">
      <p className="section-label">Live Network Visualizer</p>
      <h2 className="section-title">Signal Propagation Map</h2>
      <p className="section-sub">
        Real-time visualization of wireless signal distribution across
        your network topology — animated from the access point outward.
      </p>

      <div className="dot-grid-wrapper" ref={gridRef}>
        {Array.from({ length: totalDots }, (_, i) => (
          <div key={i} className="dot" />
        ))}
      </div>
    </section>
  );
}
