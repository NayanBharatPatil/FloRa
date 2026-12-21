import React, { useState } from 'react';
import { X, Copy, Check, Download, Upload } from 'lucide-react';

export default function JsonModal({ mode, blueprint, onClose, onImport }) {
  const [text, setText] = useState(() =>
    mode === 'export' ? JSON.stringify(blueprint, null, 2) : ''
  );
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Could not copy to clipboard.');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (blueprint.name || 'project-blueprint')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    a.href = url;
    a.download = `${slug || 'blueprint'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setText(String(reader.result || ''));
      setError('');
    };
    reader.readAsText(file);
  };

  const handleApplyImport = () => {
    try {
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) {
        setError('Invalid blueprint JSON: expected { nodes: [], edges: [] }.');
        return;
      }
      onImport(parsed);
      onClose();
    } catch (err) {
      setError(`JSON parse error: ${err.message}`);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal-card" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{mode === 'export' ? 'Export Reusable Blueprint JSON' : 'Import Blueprint JSON'}</h3>
            <p className="sidebar-sub">
              {mode === 'export'
                ? 'Save this config file inside any other project to visualize its Stage 1 architecture.'
                : 'Paste a blueprint JSON or upload a saved .json file.'}
            </p>
          </div>
          <button type="button" className="subtle-icon-btn" onClick={onClose}>
            <X size={17} />
          </button>
        </div>

        {mode === 'import' && (
          <div className="modal-upload-row">
            <label className="btn-ghost is-sm file-upload-btn">
              <Upload size={14} /> Choose .json file
              <input type="file" accept=".json,application/json" onChange={handleFile} hidden />
            </label>
          </div>
        )}

        <textarea
          className="modal-textarea"
          value={text}
          readOnly={mode === 'export'}
          onChange={(e) => {
            setText(e.target.value);
            setError('');
          }}
          placeholder='{ "name": "My Project", "nodes": [], "edges": [] }'
          spellCheck={false}
        />

        {error && <div className="modal-error">{error}</div>}

        <div className="modal-footer">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Close
          </button>
          {mode === 'export' ? (
            <>
              <button type="button" className="btn-ghost" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy JSON'}
              </button>
              <button type="button" className="btn-primary" onClick={handleDownload}>
                <Download size={14} /> Download .json
              </button>
            </>
          ) : (
            <button type="button" className="btn-primary" onClick={handleApplyImport}>
              <Upload size={14} /> Load Blueprint
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
