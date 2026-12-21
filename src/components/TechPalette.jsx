import React, { useState } from 'react';
import { Search, GripVertical, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { TECH_CATALOG, TECH_CATEGORIES } from '../data/techCatalog';
import TechLogo3D from './TechLogo3D';

export default function TechPalette({ collapsed, onToggleCollapse, onQuickAdd }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  if (collapsed) {
    return (
      <aside className="palette-collapsed">
        <button
          type="button"
          className="icon-rail-btn"
          title="Open tech palette"
          onClick={onToggleCollapse}
        >
          <PanelLeftOpen size={18} />
        </button>
      </aside>
    );
  }

  const filtered = TECH_CATALOG.filter((tech) => {
    const matchCat = category === 'all' || tech.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      tech.name.toLowerCase().includes(q) ||
      tech.defaultRole.toLowerCase().includes(q) ||
      tech.category.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const handleDragStart = (e, techId) => {
    e.dataTransfer.setData('application/x-flowforge-tech', techId);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <aside className="sidebar palette-sidebar">
      <div className="sidebar-header">
        <div>
          <h2>3D Tech Blocks</h2>
          <p className="sidebar-sub">Drag onto canvas or click to add</p>
        </div>
        <button
          type="button"
          className="subtle-icon-btn"
          title="Collapse palette"
          onClick={onToggleCollapse}
        >
          <PanelLeftClose size={16} />
        </button>
      </div>

      <div className="palette-search-wrap">
        <Search size={14} className="search-icon" />
        <input
          className="palette-search"
          placeholder="Search Java, SQL, Python..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="palette-cats">
        {TECH_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`cat-pill ${category === cat.id ? 'is-active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="palette-grid">
        {filtered.map((tech) => (
          <div
            key={tech.id}
            className="palette-item"
            draggable
            onDragStart={(e) => handleDragStart(e, tech.id)}
            onClick={() => onQuickAdd(tech.id)}
            title={`Click or drag to add ${tech.name}`}
          >
            <TechLogo3D techId={tech.id} size="sm" interactive={false} />
            <div className="palette-item-info">
              <span className="palette-item-name">{tech.name}</span>
              <span className="palette-item-role">{tech.defaultRole}</span>
            </div>
            <GripVertical size={13} className="palette-grip" />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="palette-empty">No matching tech modules.</div>
        )}
      </div>
    </aside>
  );
}
