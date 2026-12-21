import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Check, X } from 'lucide-react';
import TechLogo3D from './TechLogo3D';
import FunctionTree from './FunctionTree';
import { getTech } from '../data/techCatalog';
import { countTreeItems, ITEM_TYPES } from '../utils/treeUtils';

export default function FlowNode({
  node,
  isSelected,
  isConnectingTarget,
  onSelect,
  onStartDrag,
  onStartConnect,
  onCompleteConnect,
  onToggleNodeTree,
  onToggleBranch,
  onAddTreeItem,
  onUpdateTreeItem,
  onDeleteTreeItem
}) {
  const tech = getTech(node.techId);
  const totalCount = countTreeItems(node.functions);
  const [addingRoot, setAddingRoot] = useState(false);
  const [rootName, setRootName] = useState('');
  const [rootType, setRootType] = useState('folder');

  const handleHeaderMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('button, input, select')) return;
    e.stopPropagation();
    onSelect(node.id);
    onStartDrag(e, node);
  };

  const submitRoot = (e) => {
    e.preventDefault();
    const trimmed = rootName.trim();
    if (!trimmed) return;
    onAddTreeItem(node.id, null, trimmed, rootType);
    setRootName('');
    setAddingRoot(false);
  };

  return (
    <div
      className={`flow-node ${isSelected ? 'is-selected' : ''} ${isConnectingTarget ? 'is-target' : ''}`}
      data-node-id={node.id}
      style={{
        left: node.x,
        top: node.y,
        width: node.width || 270,
        '--node-accent': node.customColor || tech.accent,
        '--node-glow': tech.glow
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelect(node.id);
      }}
      onMouseUp={(e) => {
        if (isConnectingTarget) {
          e.stopPropagation();
          onCompleteConnect(node.id);
        }
      }}
    >
      {/* Connection ports */}
      <button
        type="button"
        className="node-port port-left"
        title="Input port (drop connection here)"
        onMouseUp={(e) => {
          e.stopPropagation();
          onCompleteConnect(node.id, 'left');
        }}
        onMouseDown={(e) => {
          e.stopPropagation();
          onStartConnect(e, node.id, 'left');
        }}
      />
      <button
        type="button"
        className="node-port port-right"
        title="Output port (drag to connect)"
        onMouseDown={(e) => {
          e.stopPropagation();
          onStartConnect(e, node.id, 'right');
        }}
        onMouseUp={(e) => {
          e.stopPropagation();
          onCompleteConnect(node.id, 'right');
        }}
      />

      {/* Accent top bar */}
      <div className="node-accent-bar" />

      {/* Header with 3D Logo */}
      <div className="node-header" onMouseDown={handleHeaderMouseDown}>
        <TechLogo3D techId={node.techId} size="md" />
        <div className="node-title-wrap">
          <div className="node-tech-tag">{tech.name}</div>
          <div className="node-title">{node.title}</div>
          <div className="node-role">{node.role}</div>
        </div>
        <button
          type="button"
          className="node-collapse-btn"
          title={node.treeExpanded ? 'Collapse functions' : 'Expand functions'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleNodeTree(node.id);
          }}
        >
          {node.treeExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
        </button>
      </div>

      {/* Expandable Function / Sub-function section */}
      <div className="node-meta-bar">
        <span className="node-fn-count">
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </span>
        <button
          type="button"
          className="node-add-root-btn"
          onClick={(e) => {
            e.stopPropagation();
            if (!node.treeExpanded) onToggleNodeTree(node.id);
            setAddingRoot(true);
            setRootName('');
          }}
        >
          <Plus size={12} /> Add function
        </button>
      </div>

      {node.treeExpanded && (
        <div className="node-tree-body" onMouseDown={(e) => e.stopPropagation()}>
          <FunctionTree
            items={node.functions}
            compact
            onToggle={(itemId) => onToggleBranch(node.id, itemId)}
            onAddChild={(parentId, name, type) => onAddTreeItem(node.id, parentId, name, type)}
            onUpdateItem={(itemId, patch) => onUpdateTreeItem(node.id, itemId, patch)}
            onDeleteItem={(itemId) => onDeleteTreeItem(node.id, itemId)}
          />

          {addingRoot && (
            <form className="tree-add-form is-root" onSubmit={submitRoot}>
              <select
                className="tree-type-select"
                value={rootType}
                onChange={(e) => setRootType(e.target.value)}
              >
                {ITEM_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <input
                autoFocus
                className="tree-inline-input"
                placeholder="e.g. src, server..."
                value={rootName}
                onChange={(e) => setRootName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setAddingRoot(false);
                }}
              />
              <button type="submit" className="tree-action-btn is-confirm" title="Add">
                <Check size={12} />
              </button>
              <button type="button" className="tree-action-btn" onClick={() => setAddingRoot(false)} title="Cancel">
                <X size={12} />
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
