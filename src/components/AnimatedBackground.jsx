/**
 * AnimatedBackground — the site's signature visual motif.
 *
 * Rendered once, fixed behind all content. A faint circuit-board / node-graph
 * pattern nods to the embedded-systems side of Rohit's work, drifting almost
 * imperceptibly rather than looping obviously — this is meant to be felt,
 * not noticed. Pure SVG + CSS, no canvas or JS animation loop, so it never
 * competes with real content for attention or performance budget.
 */
export default function AnimatedBackground() {
  const nodes = [
    { x: 80, y: 120 }, { x: 260, y: 60 }, { x: 420, y: 180 }, { x: 620, y: 90 },
    { x: 180, y: 320 }, { x: 480, y: 340 }, { x: 760, y: 260 }, { x: 900, y: 140 },
    { x: 340, y: 470 }, { x: 700, y: 460 }, { x: 60, y: 500 }, { x: 980, y: 400 },
  ];

  const edges = [
    [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [5, 6], [6, 7], [3, 7],
    [4, 8], [5, 9], [8, 9], [8, 10], [9, 11], [6, 3],
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-midnight-950"
    >
      <div className="absolute inset-0 bg-glow-primary" />
      <div className="absolute inset-0 bg-glow-accent" />

      <svg
        className="absolute left-1/2 top-0 h-[900px] w-[1400px] -translate-x-1/2 opacity-[0.16] animate-float"
        viewBox="0 0 1000 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="#38BDF8"
            strokeWidth="1"
          />
        ))}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i % 3 === 0 ? 4 : 2.5}
            fill={i % 3 === 0 ? '#38BDF8' : '#2563EB'}
            className="animate-pulse-slow"
            style={{ animationDelay: `${(i % 5) * 0.6}s` }}
          />
        ))}
      </svg>

      {/* Grid fade so the pattern never fights with foreground content */}
      <div className="absolute inset-0 bg-grid-fade" />
    </div>
  );
}
