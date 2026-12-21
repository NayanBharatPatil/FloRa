import React, { useEffect, useRef, useState } from 'react';
import Toolbar from './components/Toolbar';
import TechPalette from './components/TechPalette';
import FlowCanvas from './components/FlowCanvas';
import InspectorPanel from './components/InspectorPanel';
import JsonModal from './components/JsonModal';
import { getTech } from './data/techCatalog';
import { createFullStackPreset, PRESET_LIST } from './data/presets';
import {
  generateId,
  cloneTreeWithNewIds,
  updateTreeItem,
  addTreeChild,
  deleteTreeItem,
  setAllTreeExpanded
} from './utils/treeUtils';

const STORAGE_KEY = 'flowforge_3d_blueprint_v2';

function loadInitialBlueprint() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
        return parsed;
      }
    }
  } catch {
    // fall back to default preset
  }
  return createFullStackPreset();
}

export default function App() {
  const [doc, setDoc] = useState(() => ({
    past: [],
    present: loadInitialBlueprint(),
    future: []
  }));
  const blueprint = doc.present;
  const dragSnapshotRef = useRef(null);

  const [selectedNodeId, setSelectedNodeId] = useState('node_java_core');
  const [selectedEdgeId, setSelectedEdgeId] = useState(null);

  const [viewport, setViewport] = useState({ x: 30, y: 20, zoom: 0.92 });
  const [showGrid, setShowGrid] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [showFlowAnimation, setShowFlowAnimation] = useState(true);
  const [theme, setTheme] = useState('dark');

  const [paletteCollapsed, setPaletteCollapsed] = useState(false);
  const [inspectorCollapsed, setInspectorCollapsed] = useState(false);
  const [modalMode, setModalMode] = useState(null); // 'export' | 'import' | null

  // Persist blueprint changes locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blueprint));
    } catch {
      // ignore storage quota errors
    }
  }, [blueprint]);

  // Auto-fit initial blueprint cleanly to viewport
  useEffect(() => {
    const timer = setTimeout(() => {
      handleFitView();
    }, 30);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setBlueprint = (updater) => {
    setDoc((d) => {
      const next = typeof updater === 'function' ? updater(d.present) : updater;
      if (next === d.present) return d;
      return { ...d, present: next };
    });
  };

  const commitChange = (updater) => {
    setDoc((d) => {
      const next = typeof updater === 'function' ? updater(d.present) : updater;
      if (next === d.present) return d;
      return {
        past: [...d.past.slice(-39), d.present],
        present: next,
        future: []
      };
    });
  };

  const handleUndo = () => {
    setDoc((d) => {
      if (!d.past.length) return d;
      const previous = d.past[d.past.length - 1];
      return {
        past: d.past.slice(0, -1),
        present: previous,
        future: [d.present, ...d.future.slice(0, 39)]
      };
    });
  };

  const handleRedo = () => {
    setDoc((d) => {
      if (!d.future.length) return d;
      const next = d.future[0];
      return {
        past: [...d.past.slice(-39), d.present],
        present: next,
        future: d.future.slice(1)
      };
    });
  };

  // Keyboard shortcuts (Undo, Redo, Delete)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target.tagName;
      const isEditingText = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (isEditingText) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))
      ) {
        e.preventDefault();
        handleRedo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId) {
          handleDeleteNode(selectedNodeId);
        } else if (selectedEdgeId) {
          handleDeleteEdge(selectedEdgeId);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const createNodeFromTech = (techId, x, y) => {
    const tech = getTech(techId);
    const newNode = {
      id: generateId('node'),
      techId: tech.id,
      title: tech.name,
      role: tech.defaultRole,
      x,
      y,
      width: 270,
      treeExpanded: true,
      notes: '',
      functions: cloneTreeWithNewIds(tech.defaultFunctions)
    };
    commitChange((prev) => ({
      ...prev,
      nodes: [...prev.nodes, newNode]
    }));
    setSelectedNodeId(newNode.id);
    setSelectedEdgeId(null);
  };

  const handleQuickAddTech = (techId) => {
    const offset = (blueprint.nodes.length % 6) * 28;
    const x = Math.round((160 - viewport.x) / viewport.zoom + offset);
    const y = Math.round((120 - viewport.y) / viewport.zoom + offset);
    createNodeFromTech(techId, x, y);
  };

  const handleMoveNode = (nodeId, x, y) => {
    if (!dragSnapshotRef.current) {
      dragSnapshotRef.current = blueprint;
    }
    setBlueprint((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === nodeId ? { ...n, x, y } : n))
    }));
  };

  const handleCommitMove = () => {
    if (dragSnapshotRef.current) {
      const snapshot = dragSnapshotRef.current;
      dragSnapshotRef.current = null;
      setDoc((d) => {
        if (snapshot === d.present) return d;
        return {
          past: [...d.past.slice(-39), snapshot],
          present: d.present,
          future: []
        };
      });
    }
  };

  const handleUpdateNode = (nodeId, patch) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === nodeId ? { ...n, ...patch } : n))
    }));
  };

  const handleDuplicateNode = (nodeId) => {
    const target = blueprint.nodes.find((n) => n.id === nodeId);
    if (!target) return;
    const copy = {
      ...target,
      id: generateId('node'),
      title: `${target.title} Copy`,
      x: target.x + 40,
      y: target.y + 40,
      functions: cloneTreeWithNewIds(target.functions)
    };
    commitChange((prev) => ({ ...prev, nodes: [...prev.nodes, copy] }));
    setSelectedNodeId(copy.id);
  };

  const handleDeleteNode = (nodeId) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.filter((n) => n.id !== nodeId),
      edges: prev.edges.filter((e) => e.source !== nodeId && e.target !== nodeId)
    }));
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
  };

  const handleCreateEdge = (sourceId, targetId) => {
    const exists = blueprint.edges.some(
      (e) => e.source === sourceId && e.target === targetId
    );
    if (exists) return;
    const srcNode = blueprint.nodes.find((n) => n.id === sourceId);
    const color = srcNode?.customColor || getTech(srcNode?.techId).accent;
    const newEdge = {
      id: generateId('edge'),
      source: sourceId,
      target: targetId,
      label: 'Data Flow',
      animated: true,
      style: 'solid',
      color
    };
    commitChange((prev) => ({ ...prev, edges: [...prev.edges, newEdge] }));
    setSelectedEdgeId(newEdge.id);
    setSelectedNodeId(null);
  };

  const handleUpdateEdge = (edgeId, patch) => {
    commitChange((prev) => ({
      ...prev,
      edges: prev.edges.map((e) => (e.id === edgeId ? { ...e, ...patch } : e))
    }));
  };

  const handleDeleteEdge = (edgeId) => {
    commitChange((prev) => ({
      ...prev,
      edges: prev.edges.filter((e) => e.id !== edgeId)
    }));
    if (selectedEdgeId === edgeId) setSelectedEdgeId(null);
  };

  // Tree mutations
  const handleToggleNodeTree = (nodeId) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId ? { ...n, treeExpanded: !n.treeExpanded } : n
      )
    }));
  };

  const handleExpandAllNodes = (expanded) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => ({
        ...n,
        treeExpanded: expanded,
        functions: setAllTreeExpanded(n.functions, expanded)
      }))
    }));
  };

  const handleExpandAllTree = (nodeId, expanded) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, treeExpanded: true, functions: setAllTreeExpanded(n.functions, expanded) }
          : n
      )
    }));
  };

  const handleToggleBranch = (nodeId, itemId) => {
    setBlueprint((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              functions: updateTreeItem(n.functions, itemId, (item) => ({
                ...item,
                expanded: item.expanded === false ? true : false
              }))
            }
          : n
      )
    }));
  };

  const handleAddTreeItem = (nodeId, parentId, name, type = 'function', note = '') => {
    const newItem = {
      id: generateId('fn'),
      name,
      type,
      note,
      expanded: true,
      children: []
    };
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, treeExpanded: true, functions: addTreeChild(n.functions, parentId, newItem) }
          : n
      )
    }));
  };

  const handleUpdateTreeItem = (nodeId, itemId, patch) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              functions: updateTreeItem(n.functions, itemId, (item) => ({
                ...item,
                ...patch
              }))
            }
          : n
      )
    }));
  };

  const handleDeleteTreeItem = (nodeId, itemId) => {
    commitChange((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, functions: deleteTreeItem(n.functions, itemId) }
          : n
      )
    }));
  };

  const handleLoadPreset = (presetId) => {
    const preset = PRESET_LIST.find((p) => p.id === presetId);
    if (!preset) return;
    const next = preset.create();
    commitChange(next);
    setSelectedNodeId(next.nodes[0]?.id || null);
    setSelectedEdgeId(null);
    setViewport({ x: 30, y: 20, zoom: 0.92 });
  };

  const handleFitView = () => {
    if (!blueprint.nodes.length) {
      setViewport({ x: 30, y: 20, zoom: 1 });
      return;
    }
    const minX = Math.min(...blueprint.nodes.map((n) => n.x));
    const minY = Math.min(...blueprint.nodes.map((n) => n.y));
    const maxX = Math.max(...blueprint.nodes.map((n) => n.x + (n.width || 270))) + 90;
    const maxY = Math.max(...blueprint.nodes.map((n) => n.y + (n.treeExpanded ? 320 : 120)));

    const availW = Math.max(400, window.innerWidth - (paletteCollapsed ? 48 : 264) - (inspectorCollapsed ? 48 : 300));
    const availH = Math.max(300, window.innerHeight - 60);

    const contentW = maxX - minX + 120;
    const contentH = maxY - minY + 120;
    const zoom = Math.max(0.42, Math.min(1.15, Math.min(availW / contentW, availH / contentH)));
    const x = (availW - (maxX - minX) * zoom) / 2 - minX * zoom;
    const y = (availH - (maxY - minY) * zoom) / 2 - minY * zoom;
    setViewport({ x, y, zoom });
  };

  const selectedNode = blueprint.nodes.find((n) => n.id === selectedNodeId) || null;
  const selectedEdge = blueprint.edges.find((e) => e.id === selectedEdgeId) || null;

  return (
    <div className="app-shell">
      <Toolbar
        projectName={blueprint.name}
        onProjectNameChange={(name) => setBlueprint((prev) => ({ ...prev, name }))}
        onLoadPreset={handleLoadPreset}
        canUndo={doc.past.length > 0}
        canRedo={doc.future.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((v) => !v)}
        snapToGrid={snapToGrid}
        onToggleSnap={() => setSnapToGrid((v) => !v)}
        showFlowAnimation={showFlowAnimation}
        onToggleFlow={() => setShowFlowAnimation((v) => !v)}
        onZoomIn={() =>
          setViewport((v) => ({ ...v, zoom: Math.min(2.2, v.zoom * 1.15) }))
        }
        onZoomOut={() =>
          setViewport((v) => ({ ...v, zoom: Math.max(0.35, v.zoom * 0.87) }))
        }
        onFitView={handleFitView}
        onExpandAllNodes={() => handleExpandAllNodes(true)}
        onCollapseAllNodes={() => handleExpandAllNodes(false)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenExport={() => setModalMode('export')}
        onOpenImport={() => setModalMode('import')}
      />

      <main className="workspace">
        <TechPalette
          collapsed={paletteCollapsed}
          onToggleCollapse={() => setPaletteCollapsed((v) => !v)}
          onQuickAdd={handleQuickAddTech}
        />

        <FlowCanvas
          nodes={blueprint.nodes}
          edges={blueprint.edges}
          selectedNodeId={selectedNodeId}
          selectedEdgeId={selectedEdgeId}
          viewport={viewport}
          snapToGrid={snapToGrid}
          showGrid={showGrid}
          showFlowAnimation={showFlowAnimation}
          onViewportChange={setViewport}
          onSelectNode={(id) => {
            setSelectedNodeId(id);
            setSelectedEdgeId(null);
          }}
          onSelectEdge={(id) => {
            setSelectedEdgeId(id);
            setSelectedNodeId(null);
          }}
          onClearSelection={() => {
            setSelectedNodeId(null);
            setSelectedEdgeId(null);
          }}
          onMoveNode={handleMoveNode}
          onCommitMove={handleCommitMove}
          onDropNewTech={createNodeFromTech}
          onCreateEdge={handleCreateEdge}
          onToggleNodeTree={handleToggleNodeTree}
          onToggleBranch={handleToggleBranch}
          onAddTreeItem={handleAddTreeItem}
          onUpdateTreeItem={handleUpdateTreeItem}
          onDeleteTreeItem={handleDeleteTreeItem}
        />

        <InspectorPanel
          collapsed={inspectorCollapsed}
          selectedNode={selectedNode}
          selectedEdge={selectedEdge}
          nodes={blueprint.nodes}
          onToggleCollapse={() => setInspectorCollapsed((v) => !v)}
          onUpdateNode={handleUpdateNode}
          onDuplicateNode={handleDuplicateNode}
          onDeleteNode={handleDeleteNode}
          onToggleBranch={handleToggleBranch}
          onExpandAllTree={handleExpandAllTree}
          onAddTreeItem={handleAddTreeItem}
          onUpdateTreeItem={handleUpdateTreeItem}
          onDeleteTreeItem={handleDeleteTreeItem}
          onUpdateEdge={handleUpdateEdge}
          onDeleteEdge={handleDeleteEdge}
        />
      </main>

      {modalMode && (
        <JsonModal
          mode={modalMode}
          blueprint={blueprint}
          onClose={() => setModalMode(null)}
          onImport={(imported) => {
            commitChange(imported);
            setSelectedNodeId(imported.nodes[0]?.id || null);
            setSelectedEdgeId(null);
            setTimeout(handleFitView, 40);
          }}
        />
      )}
    </div>
  );
}
