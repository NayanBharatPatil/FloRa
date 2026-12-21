import React from 'react';
import {
  Undo2,
  Redo2,
  Grid3X3,
  Activity,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Sun,
  Moon,
  Download,
  Upload,
  Box,
  ChevronsDownUp,
  ChevronsUpDown
} from 'lucide-react';
import { PRESET_LIST } from '../data/presets';

export default function Toolbar({
  projectName,
  onProjectNameChange,
  onLoadPreset,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  showGrid,
  onToggleGrid,
  snapToGrid,
  onToggleSnap,
  showFlowAnimation,
  onToggleFlow,
  onZoomIn,
  onZoomOut,
  onFitView,
  onExpandAllNodes,
  onCollapseAllNodes,
  theme,
  onToggleTheme,
  onOpenExport,
  onOpenImport
}) {
  return (
    <header className="toolbar">
      <div className="toolbar-left">
        <div className="brand-mark">
          <div className="brand-icon">
            <Box size={17} />
          </div>
          <span className="brand-name">FlowForge</span>
        </div>

        <div className="toolbar-divider" />

        <input
          className="project-name-input"
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          aria-label="Project blueprint name"
          title="Rename project blueprint"
        />

        <select
          className="toolbar-select"
          value=""
          onChange={(e) => {
            if (e.target.value) {
              onLoadPreset(e.target.value);
              e.target.value = '';
            }
          }}
          aria-label="Load template"
        >
          <option value="">Templates…</option>
          {PRESET_LIST.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div className="toolbar-center">
        <button type="button" className="tool-btn" onClick={onUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">
          <Undo2 size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={onRedo} disabled={!canRedo} title="Redo (Ctrl+Y)">
          <Redo2 size={15} />
        </button>

        <div className="toolbar-divider" />

        <button
          type="button"
          className={`tool-btn ${showGrid ? 'is-active' : ''}`}
          onClick={onToggleGrid}
          title="Toggle background grid"
        >
          <Grid3X3 size={15} />
        </button>
        <button
          type="button"
          className={`tool-btn text-btn ${snapToGrid ? 'is-active' : ''}`}
          onClick={onToggleSnap}
          title="Toggle snap to grid"
        >
          Snap
        </button>
        <button
          type="button"
          className={`tool-btn ${showFlowAnimation ? 'is-active' : ''}`}
          onClick={onToggleFlow}
          title="Toggle animated flow pulses"
        >
          <Activity size={15} />
        </button>

        <div className="toolbar-divider" />

        <button type="button" className="tool-btn" onClick={onExpandAllNodes} title="Expand all node trees">
          <ChevronsUpDown size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={onCollapseAllNodes} title="Collapse all node trees">
          <ChevronsDownUp size={15} />
        </button>

        <div className="toolbar-divider" />

        <button type="button" className="tool-btn" onClick={onZoomOut} title="Zoom out">
          <ZoomOut size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={onFitView} title="Fit blueprint in view">
          <Maximize2 size={14} />
        </button>
        <button type="button" className="tool-btn" onClick={onZoomIn} title="Zoom in">
          <ZoomIn size={15} />
        </button>
      </div>

      <div className="toolbar-right">
        <button type="button" className="tool-btn" onClick={onToggleTheme} title="Toggle dark/light theme">
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <button type="button" className="btn-ghost is-sm" onClick={onOpenImport}>
          <Upload size={14} /> Import
        </button>
        <button type="button" className="btn-primary is-sm" onClick={onOpenExport}>
          <Download size={14} /> Export JSON
        </button>
      </div>
    </header>
  );
}
