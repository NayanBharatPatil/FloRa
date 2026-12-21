import React, { useEffect, useRef, useState } from 'react';
import FlowNode from './FlowNode';
import FlowEdges from './FlowEdges';
import TechLogo3D from './TechLogo3D';

const GRID_SIZE = 20;

export default function FlowCanvas({
  nodes,
  edges,
  selectedNodeId,
  selectedEdgeId,
  viewport,
  snapToGrid,
  showGrid,
  showFlowAnimation,
  onViewportChange,
  onSelectNode,
  onSelectEdge,
  onClearSelection,
  onMoveNode,
  onCommitMove,
  onDropNewTech,
  onCreateEdge,
  onToggleNodeTree,
  onToggleBranch,
  onAddTreeItem,
  onUpdateTreeItem,
  onDeleteTreeItem
}) {
  const containerRef = useRef(null);
  const [panning, setPanning] = useState(null);
  const [draggingNode, setDraggingNode] = useState(null);
  const [connecting, setConnecting] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const clientToWorld = (clientX, clientY) => {
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (clientX - rect.left - viewport.x) / viewport.zoom,
      y: (clientY - rect.top - viewport.y) / viewport.zoom
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (panning) {
        const dx = e.clientX - panning.startX;
        const dy = e.clientY - panning.startY;
        onViewportChange({
          ...viewport,
          x: panning.originX + dx,
          y: panning.originY + dy
        });
      } else if (draggingNode) {
        const world = clientToWorld(e.clientX, e.clientY);
        let nx = world.x - draggingNode.offsetX;
        let ny = world.y - draggingNode.offsetY;
        if (snapToGrid) {
          nx = Math.round(nx / GRID_SIZE) * GRID_SIZE;
          ny = Math.round(ny / GRID_SIZE) * GRID_SIZE;
        }
        onMoveNode(draggingNode.id, nx, ny);
      } else if (connecting) {
        const world = clientToWorld(e.clientX, e.clientY);
        setConnecting((prev) => (prev ? { ...prev, x: world.x, y: world.y } : null));
      }
    };

    const handleMouseUp = () => {
      if (panning) {
        setPanning(null);
      }
      if (draggingNode) {
        onCommitMove();
        setDraggingNode(null);
      }
      if (connecting) {
        setConnecting(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  });

  const handleCanvasMouseDown = (e) => {
    if (e.button !== 0 && e.button !== 1) return;
    onClearSelection();
    setPanning({
      startX: e.clientX,
      startY: e.clientY,
      originX: viewport.x,
      originY: viewport.y
    });
  };

  const handleWheel = (e) => {
    // Ctrl/Meta or plain wheel zooms smoothly toward cursor
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.09 : 0.915;
    const nextZoom = Math.max(0.35, Math.min(2.2, viewport.zoom * factor));
    const ratio = nextZoom / viewport.zoom;
    onViewportChange({
      zoom: nextZoom,
      x: mouseX - (mouseX - viewport.x) * ratio,
      y: mouseY - (mouseY - viewport.y) * ratio
    });
  };

  const handleStartDragNode = (e, node) => {
    const world = clientToWorld(e.clientX, e.clientY);
    setDraggingNode({
      id: node.id,
      offsetX: world.x - node.x,
      offsetY: world.y - node.y
    });
  };

  const handleStartConnect = (e, sourceId, sourceSide) => {
    const world = clientToWorld(e.clientX, e.clientY);
    setConnecting({
      sourceId,
      sourceSide,
      x: world.x,
      y: world.y
    });
  };

  const handleCompleteConnect = (targetId) => {
    if (connecting && connecting.sourceId !== targetId) {
      onCreateEdge(connecting.sourceId, targetId);
    }
    setConnecting(null);
  };

  const handleDragOver = (e) => {
    if (e.dataTransfer.types.includes('application/x-flowforge-tech')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      if (!isDragOver) setIsDragOver(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const techId = e.dataTransfer.getData('application/x-flowforge-tech');
    if (!techId) return;
    const world = clientToWorld(e.clientX, e.clientY);
    let x = world.x - 135;
    let y = world.y - 45;
    if (snapToGrid) {
      x = Math.round(x / GRID_SIZE) * GRID_SIZE;
      y = Math.round(y / GRID_SIZE) * GRID_SIZE;
    }
    onDropNewTech(techId, x, y);
  };

  const gridStyle = showGrid
    ? {
        backgroundSize: `${28 * viewport.zoom}px ${28 * viewport.zoom}px`,
        backgroundPosition: `${viewport.x}px ${viewport.y}px`
      }
    : undefined;

  return (
    <div
      ref={containerRef}
      className={`flow-canvas ${showGrid ? 'has-grid' : ''} ${panning ? 'is-panning' : ''} ${isDragOver ? 'is-drag-over' : ''}`}
      style={gridStyle}
      onMouseDown={handleCanvasMouseDown}
      onWheel={handleWheel}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div
        className="flow-world"
        style={{
          transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`
        }}
      >
        <FlowEdges
          nodes={nodes}
          edges={edges}
          selectedEdgeId={selectedEdgeId}
          connecting={connecting}
          showFlowAnimation={showFlowAnimation}
          onSelectEdge={onSelectEdge}
        />

        {nodes.map((node) => (
          <FlowNode
            key={node.id}
            node={node}
            isSelected={selectedNodeId === node.id}
            isConnectingTarget={Boolean(connecting && connecting.sourceId !== node.id)}
            onSelect={onSelectNode}
            onStartDrag={handleStartDragNode}
            onStartConnect={handleStartConnect}
            onCompleteConnect={handleCompleteConnect}
            onToggleNodeTree={onToggleNodeTree}
            onToggleBranch={onToggleBranch}
            onAddTreeItem={onAddTreeItem}
            onUpdateTreeItem={onUpdateTreeItem}
            onDeleteTreeItem={onDeleteTreeItem}
          />
        ))}
      </div>

      {nodes.length === 0 && (
        <div className="canvas-empty-state">
          <div className="empty-logos-row">
            <TechLogo3D techId="java" size="md" />
            <TechLogo3D techId="python" size="md" />
            <TechLogo3D techId="sql" size="md" />
            <TechLogo3D techId="react" size="md" />
          </div>
          <h3>Design your Stage 1 architecture</h3>
          <p>
            Drag any 3D technology badge from the left palette onto this canvas,
            add functions &amp; sub-functions like <code>src</code> and <code>server</code>,
            then connect nodes using their side ports.
          </p>
        </div>
      )}

      {connecting && (
        <div className="canvas-hint-banner">
          Drop onto another node&apos;s port to connect
        </div>
      )}

      <div className="canvas-hud">
        <span>{nodes.length} nodes</span>
        <span className="hud-sep">•</span>
        <span>{edges.length} links</span>
        <span className="hud-sep">•</span>
        <span>{Math.round(viewport.zoom * 100)}%</span>
        <span className="hud-sep">•</span>
        <span className="hud-tip">Drag ports to link • Scroll to zoom</span>
      </div>
    </div>
  );
}
