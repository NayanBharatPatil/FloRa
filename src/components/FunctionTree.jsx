import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  Code2,
  FileCode2,
  Globe,
  Table2,
  Box,
  Layers,
  Plus,
  Trash2,
  Check,
  X
} from 'lucide-react';
import { ITEM_TYPES } from '../utils/treeUtils';

function getTypeIcon(type, hasChildren, isExpanded) {
  switch (type) {
    case 'folder':
      return isExpanded && hasChildren ? <FolderOpen size={13} /> : <Folder size={13} />;
    case 'function':
      return <Code2 size={13} />;
    case 'file':
      return <FileCode2 size={13} />;
    case 'endpoint':
      return <Globe size={13} />;
    case 'table':
      return <Table2 size={13} />;
    case 'class':
      return <Box size={13} />;
    case 'module':
    default:
      return <Layers size={13} />;
  }
}

function getTypeColor(type) {
  const found = ITEM_TYPES.find((t) => t.id === type);
  return found ? found.color : '#94a3b8';
}

function TreeBranch({
  item,
  depth = 0,
  compact = false,
  onToggle,
  onAddChild,
  onUpdateItem,
  onDeleteItem
}) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('function');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);

  const hasChildren = Boolean(item.children && item.children.length > 0);
  const isExpanded = item.expanded !== false;
  const color = getTypeColor(item.type);

  const submitChild = (e) => {
    e?.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddChild(item.id, trimmed, newType);
    setNewName('');
    setAdding(false);
  };

  const submitEdit = (e) => {
    e?.preventDefault();
    const trimmed = editName.trim();
    if (!trimmed) {
      setEditName(item.name);
      setEditing(false);
      return;
    }
    onUpdateItem(item.id, { name: trimmed });
    setEditing(false);
  };

  return (
    <div className="tree-branch">
      <div
        className={`tree-row ${compact ? 'is-compact' : ''}`}
        style={{ paddingLeft: `${depth * (compact ? 13 : 16) + 4}px` }}
        title={item.note || item.name}
      >
        <button
          type="button"
          className={`tree-toggle ${hasChildren ? '' : 'is-empty'}`}
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) onToggle(item.id);
          }}
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          {hasChildren ? (isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />) : <span className="tree-dot" style={{ background: color }} />}
        </button>

        <span className="tree-icon" style={{ color }}>
          {getTypeIcon(item.type, hasChildren, isExpanded)}
        </span>

        {editing ? (
          <form className="tree-inline-form" onSubmit={submitEdit} onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              className="tree-inline-input"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setEditName(item.name);
                  setEditing(false);
                }
              }}
              onBlur={submitEdit}
            />
          </form>
        ) : (
          <div
            className="tree-label-group"
            onDoubleClick={(e) => {
              e.stopPropagation();
              setEditName(item.name);
              setEditing(true);
            }}
          >
            <span className="tree-name">{item.name}</span>
            {!compact && item.note && <span className="tree-note">{item.note}</span>}
          </div>
        )}

        <div className="tree-row-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="tree-action-btn"
            title="Add sub-function"
            onClick={() => {
              setAdding(true);
              setNewName('');
            }}
          >
            <Plus size={11} />
          </button>
          <button
            type="button"
            className="tree-action-btn is-danger"
            title="Delete item"
            onClick={() => onDeleteItem(item.id)}
          >
            <Trash2 size={11} />
          </button>
        </div>
      </div>

      {adding && (
        <form
          className="tree-add-form"
          style={{ marginLeft: `${(depth + 1) * (compact ? 13 : 16) + 8}px` }}
          onSubmit={submitChild}
          onClick={(e) => e.stopPropagation()}
        >
          <select
            className="tree-type-select"
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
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
            placeholder="Sub-function name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setAdding(false);
            }}
          />
          <button type="submit" className="tree-action-btn is-confirm" title="Add">
            <Check size={12} />
          </button>
          <button type="button" className="tree-action-btn" onClick={() => setAdding(false)} title="Cancel">
            <X size={12} />
          </button>
        </form>
      )}

      {hasChildren && isExpanded && (
        <div className="tree-children">
          {item.children.map((child) => (
            <TreeBranch
              key={child.id}
              item={child}
              depth={depth + 1}
              compact={compact}
              onToggle={onToggle}
              onAddChild={onAddChild}
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FunctionTree({
  items = [],
  compact = false,
  onToggle,
  onAddChild,
  onUpdateItem,
  onDeleteItem
}) {
  if (!items.length) {
    return (
      <div className="tree-empty">
        No functions yet. Add one like <code>src</code> or <code>server</code>.
      </div>
    );
  }

  return (
    <div className={`function-tree ${compact ? 'is-compact' : ''}`}>
      {items.map((item) => (
        <TreeBranch
          key={item.id}
          item={item}
          depth={0}
          compact={compact}
          onToggle={onToggle}
          onAddChild={onAddChild}
          onUpdateItem={onUpdateItem}
          onDeleteItem={onDeleteItem}
        />
      ))}
    </div>
  );
}
