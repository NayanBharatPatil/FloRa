import React, { useState } from 'react';
import {
  Trash2,
  Copy,
  Plus,
  PanelRightClose,
  PanelRightOpen,
  ChevronsDownUp,
  ChevronsUpDown,
  ArrowRight
} from 'lucide-react';
import TechLogo3D from './TechLogo3D';
import FunctionTree from './FunctionTree';
import { TECH_CATALOG, getTech } from '../data/techCatalog';
import { ITEM_TYPES } from '../utils/treeUtils';

const COLOR_SWATCHES = [
  '#f97316',
  '#3b82f6',
  '#06b6d4',
  '#38bdf8',
  '#22c55e',
  '#eab308',
  '#8b5cf6',
  '#ec4899',
  '#ef4444',
  '#94a3b8'
];

export default function InspectorPanel({
  collapsed,
  selectedNode,
  selectedEdge,
  nodes,
  onToggleCollapse,
  onUpdateNode,
  onDuplicateNode,
  onDeleteNode,
  onToggleBranch,
  onExpandAllTree,
  onAddTreeItem,
  onUpdateTreeItem,
  onDeleteTreeItem,
  onUpdateEdge,
  onDeleteEdge
}) {
  const [newFnName, setNewFnName] = useState('');
  const [newFnType, setNewFnType] = useState('folder');
  const [newFnNote, setNewFnNote] = useState('');

  if (collapsed) {
    return (
      <aside className="inspector-collapsed">
        <button
          type="button"
          className="icon-rail-btn"
          title="Open inspector"
          onClick={onToggleCollapse}
        >
          <PanelRightOpen size={18} />
        </button>
      </aside>
    );
  }

  const handleAddRoot = (e) => {
    e.preventDefault();
    if (!selectedNode || !newFnName.trim()) return;
    onAddTreeItem(selectedNode.id, null, newFnName.trim(), newFnType, newFnNote.trim());
    setNewFnName('');
    setNewFnNote('');
  };

  return (
    <aside className="sidebar inspector-sidebar">
      <div className="sidebar-header">
        <div>
          <h2>{selectedNode ? 'Node Inspector' : selectedEdge ? 'Connection' : 'Inspector'}</h2>
          <p className="sidebar-sub">
            {selectedNode
              ? 'Edit 3D module & functions'
              : selectedEdge
              ? 'Customize link label & style'
              : 'Select a node or link'}
          </p>
        </div>
        <button
          type="button"
          className="subtle-icon-btn"
          title="Collapse inspector"
          onClick={onToggleCollapse}
        >
          <PanelRightClose size={16} />
        </button>
      </div>

      {selectedNode && (
        <div className="inspector-scroll">
          <div className="inspector-hero">
            <TechLogo3D techId={selectedNode.techId} size="lg" />
            <div className="inspector-hero-text">
              <span className="hero-badge">{getTech(selectedNode.techId).name}</span>
              <h3>{selectedNode.title}</h3>
              <p>{selectedNode.role}</p>
            </div>
          </div>

          <div className="inspector-section">
            <label className="field-label">Technology Logo (3D)</label>
            <select
              className="field-input"
              value={selectedNode.techId}
              onChange={(e) => onUpdateNode(selectedNode.id, { techId: e.target.value })}
            >
              {TECH_CATALOG.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <label className="field-label">Title</label>
            <input
              className="field-input"
              value={selectedNode.title}
              onChange={(e) => onUpdateNode(selectedNode.id, { title: e.target.value })}
            />

            <label className="field-label">Role / Subtitle</label>
            <input
              className="field-input"
              value={selectedNode.role}
              onChange={(e) => onUpdateNode(selectedNode.id, { role: e.target.value })}
            />

            <label className="field-label">Accent Color</label>
            <div className="swatch-row">
              {COLOR_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className={`color-swatch ${(selectedNode.customColor || getTech(selectedNode.techId).accent) === hex ? 'is-active' : ''}`}
                  style={{ background: hex }}
                  onClick={() => onUpdateNode(selectedNode.id, { customColor: hex })}
                  aria-label={`Set color ${hex}`}
                />
              ))}
            </div>

            <label className="field-label">Architecture Notes</label>
            <textarea
              className="field-textarea"
              rows={3}
              placeholder="Describe what this module does in your project..."
              value={selectedNode.notes || ''}
              onChange={(e) => onUpdateNode(selectedNode.id, { notes: e.target.value })}
            />
          </div>

          <div className="inspector-section">
            <div className="section-title-row">
              <label className="field-label" style={{ margin: 0 }}>Functions &amp; Sub-functions</label>
              <div className="mini-btn-group">
                <button
                  type="button"
                  className="subtle-icon-btn"
                  title="Expand all branches"
                  onClick={() => onExpandAllTree(selectedNode.id, true)}
                >
                  <ChevronsUpDown size={14} />
                </button>
                <button
                  type="button"
                  className="subtle-icon-btn"
                  title="Collapse all branches"
                  onClick={() => onExpandAllTree(selectedNode.id, false)}
                >
                  <ChevronsDownUp size={14} />
                </button>
              </div>
            </div>

            <form className="inspector-add-fn" onSubmit={handleAddRoot}>
              <div className="add-fn-row">
                <select
                  className="field-input is-sm"
                  style={{ width: 105 }}
                  value={newFnType}
                  onChange={(e) => setNewFnType(e.target.value)}
                >
                  {ITEM_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <input
                  className="field-input is-sm"
                  placeholder="src, server, login()..."
                  value={newFnName}
                  onChange={(e) => setNewFnName(e.target.value)}
                />
              </div>
              <div className="add-fn-row">
                <input
                  className="field-input is-sm"
                  placeholder="Optional note..."
                  value={newFnNote}
                  onChange={(e) => setNewFnNote(e.target.value)}
                />
                <button type="submit" className="btn-primary is-sm">
                  <Plus size={13} /> Add
                </button>
              </div>
            </form>

            <div className="inspector-tree-box">
              <FunctionTree
                items={selectedNode.functions}
                onToggle={(itemId) => onToggleBranch(selectedNode.id, itemId)}
                onAddChild={(parentId, name, type) =>
                  onAddTreeItem(selectedNode.id, parentId, name, type)
                }
                onUpdateItem={(itemId, patch) =>
                  onUpdateTreeItem(selectedNode.id, itemId, patch)
                }
                onDeleteItem={(itemId) => onDeleteTreeItem(selectedNode.id, itemId)}
              />
            </div>
            <p className="field-hint">Tip: Double-click any item to rename. Click + to nest sub-functions.</p>
          </div>

          <div className="inspector-footer-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onDuplicateNode(selectedNode.id)}
            >
              <Copy size={14} /> Duplicate
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={() => onDeleteNode(selectedNode.id)}
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      )}

      {selectedEdge && !selectedNode && (() => {
        const src = nodes.find((n) => n.id === selectedEdge.source);
        const tgt = nodes.find((n) => n.id === selectedEdge.target);
        return (
          <div className="inspector-scroll">
            <div className="edge-endpoints-card">
              <span>{src?.title || 'Source'}</span>
              <ArrowRight size={14} />
              <span>{tgt?.title || 'Target'}</span>
            </div>

            <div className="inspector-section">
              <label className="field-label">Connection Label</label>
              <input
                className="field-input"
                placeholder="e.g. REST API, JDBC, JSON..."
                value={selectedEdge.label || ''}
                onChange={(e) => onUpdateEdge(selectedEdge.id, { label: e.target.value })}
              />

              <label className="field-label">Line Style</label>
              <div className="segmented-control">
                {['solid', 'dashed', 'dotted'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`seg-btn ${selectedEdge.style === st ? 'is-active' : ''}`}
                    onClick={() => onUpdateEdge(selectedEdge.id, { style: st })}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <label className="field-label">Line Color</label>
              <div className="swatch-row">
                {COLOR_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={`color-swatch ${selectedEdge.color === hex ? 'is-active' : ''}`}
                    style={{ background: hex }}
                    onClick={() => onUpdateEdge(selectedEdge.id, { color: hex })}
                  />
                ))}
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={selectedEdge.animated !== false}
                  onChange={(e) =>
                    onUpdateEdge(selectedEdge.id, { animated: e.target.checked })
                  }
                />
                <span>Animate data flow pulse</span>
              </label>
            </div>

            <div className="inspector-footer-actions">
              <button
                type="button"
                className="btn-danger"
                style={{ width: '100%' }}
                onClick={() => onDeleteEdge(selectedEdge.id)}
              >
                <Trash2 size={14} /> Remove Connection
              </button>
            </div>
          </div>
        );
      })()}

      {!selectedNode && !selectedEdge && (
        <div className="inspector-empty">
          <div className="inspector-empty-box">
            <h4>Quick Guide</h4>
            <ul>
              <li><strong>Drag</strong> a 3D logo from the left palette onto the canvas.</li>
              <li><strong>Connect</strong> modules by dragging from a right/left dot port to another node.</li>
              <li><strong>Expand</strong> nested functions like <code>Java → src → controller</code>.</li>
              <li><strong>Reuse</strong> this blueprint in any project via <em>Export / Import JSON</em>.</li>
            </ul>
          </div>
        </div>
      )}
    </aside>
  );
}
