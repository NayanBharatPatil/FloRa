import React from 'react';
import { getTech } from '../data/techCatalog';

function getPortAnchor(node, side, heightMap) {
  const width = node.width || 270;
  const measuredHeight = heightMap?.[node.id] || (node.treeExpanded ? 210 : 108);
  const cy = node.y + 42; // align visually near the 3D badge header center
  if (side === 'left') return { x: node.x, y: cy };
  if (side === 'right') return { x: node.x + width, y: cy };
  return { x: node.x + width / 2, y: node.y + Math.min(measuredHeight / 2, 60) };
}

function computeBezier(a, b, loopSide = null) {
  if (loopSide === 'right') {
    const outX = Math.max(a.x, b.x) + 88;
    const d = `M ${a.x} ${a.y} C ${outX} ${a.y}, ${outX} ${b.y}, ${b.x} ${b.y}`;
    const midX = 0.125 * a.x + 0.75 * outX + 0.125 * b.x;
    const midY = 0.5 * (a.y + b.y);
    return { d, midX, midY };
  }
  const dx = Math.abs(b.x - a.x);
  const curve = Math.max(60, Math.min(180, dx * 0.45));
  const c1x = a.x <= b.x ? a.x + curve : a.x - curve;
  const c2x = a.x <= b.x ? b.x - curve : b.x + curve;
  const d = `M ${a.x} ${a.y} C ${c1x} ${a.y}, ${c2x} ${b.y}, ${b.x} ${b.y}`;
  // Approximate cubic midpoint at t=0.5
  const midX = 0.125 * a.x + 0.375 * c1x + 0.375 * c2x + 0.125 * b.x;
  const midY = 0.125 * a.y + 0.375 * a.y + 0.375 * b.y + 0.125 * b.y;
  return { d, midX, midY };
}

export default function FlowEdges({
  nodes,
  edges,
  selectedEdgeId,
  connecting,
  showFlowAnimation,
  heightMap,
  onSelectEdge
}) {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg className="flow-edges-svg" aria-hidden="false">
      <defs>
        <filter id="edge-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {edges.map((edge) => {
          const sourceNode = nodeMap[edge.source];
          const color = edge.color || getTech(sourceNode?.techId).accent || '#38bdf8';
          return (
            <marker
              key={`m_${edge.id}`}
              id={`arrow_${edge.id}`}
              markerWidth="10"
              markerHeight="8"
              refX="8.5"
              refY="4"
              orient="auto"
            >
              <polygon points="0 0, 10 4, 0 8" fill={color} />
            </marker>
          );
        })}
        <marker
          id="arrow_preview"
          markerWidth="10"
          markerHeight="8"
          refX="8.5"
          refY="4"
          orient="auto"
        >
          <polygon points="0 0, 10 4, 0 8" fill="#38bdf8" />
        </marker>
      </defs>

      {edges.map((edge) => {
        const source = nodeMap[edge.source];
        const target = nodeMap[edge.target];
        if (!source || !target) return null;

        const isStacked = Math.abs(source.x - target.x) < 160 && Math.abs(source.y - target.y) > 140;
        const sourceIsLeft = source.x > target.x + (target.width || 270) * 0.5;
        const p1 = isStacked
          ? getPortAnchor(source, 'right', heightMap)
          : getPortAnchor(source, sourceIsLeft ? 'left' : 'right', heightMap);
        const p2 = isStacked
          ? getPortAnchor(target, 'right', heightMap)
          : getPortAnchor(target, sourceIsLeft ? 'right' : 'left', heightMap);
        const { d, midX, midY } = computeBezier(p1, p2, isStacked ? 'right' : null);
        const color = edge.color || getTech(source.techId).accent || '#38bdf8';
        const isSelected = selectedEdgeId === edge.id;
        const dash =
          edge.style === 'dashed' ? '8 6' : edge.style === 'dotted' ? '2 6' : undefined;

        return (
          <g
            key={edge.id}
            className={`flow-edge-group ${isSelected ? 'is-selected' : ''}`}
            onMouseDown={(e) => {
              e.stopPropagation();
              onSelectEdge(edge.id);
            }}
          >
            {/* Wide invisible hit target */}
            <path d={d} stroke="transparent" strokeWidth="18" fill="none" className="edge-hit" />

            {/* Soft outer glow when selected */}
            {isSelected && (
              <path d={d} stroke={color} strokeWidth="6" strokeOpacity="0.32" fill="none" filter="url(#edge-glow)" />
            )}

            {/* Main path */}
            <path
              d={d}
              stroke={color}
              strokeWidth={isSelected ? 3 : 2.2}
              strokeDasharray={dash}
              strokeOpacity={isSelected ? 1 : 0.85}
              fill="none"
              markerEnd={`url(#arrow_${edge.id})`}
              className="edge-path"
            />

            {/* Animated flowing light particle */}
            {showFlowAnimation && edge.animated !== false && (
              <circle r="3.6" fill="#ffffff" filter="url(#edge-glow)">
                <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
              </circle>
            )}

            {/* Edge label pill */}
            {edge.label && (() => {
              const pillW = Math.max(64, edge.label.length * 6.6 + 22);
              return (
                <g transform={`translate(${midX}, ${midY})`} className="edge-label-pill">
                  <rect
                    x={-pillW / 2}
                    y={-11}
                    width={pillW}
                    height={22}
                    rx="11"
                    fill="var(--surface-elevated)"
                    stroke={isSelected ? color : 'var(--border-strong)'}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="var(--text-primary)"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="system-ui, sans-serif"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })()}
          </g>
        );
      })}

      {/* Live drag-to-connect preview */}
      {connecting && (() => {
        const source = nodeMap[connecting.sourceId];
        if (!source) return null;
        const p1 = getPortAnchor(source, connecting.sourceSide || 'right', heightMap);
        const { d } = computeBezier(p1, { x: connecting.x, y: connecting.y });
        return (
          <path
            d={d}
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            fill="none"
            markerEnd="url(#arrow_preview)"
          />
        );
      })()}
    </svg>
  );
}
