let counter = 1;

export function generateId(prefix = 'id') {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}_${counter.toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function countTreeItems(items = []) {
  let total = 0;
  for (const item of items) {
    total += 1;
    if (item.children?.length) {
      total += countTreeItems(item.children);
    }
  }
  return total;
}

export function cloneTreeWithNewIds(items = []) {
  return items.map((item) => ({
    ...item,
    id: generateId('fn'),
    children: item.children ? cloneTreeWithNewIds(item.children) : []
  }));
}

export function updateTreeItem(items, targetId, updater) {
  return items.map((item) => {
    if (item.id === targetId) {
      return updater(item);
    }
    if (item.children?.length) {
      return {
        ...item,
        children: updateTreeItem(item.children, targetId, updater)
      };
    }
    return item;
  });
}

export function addTreeChild(items, parentId, newChild) {
  if (!parentId) {
    return [...items, newChild];
  }
  return items.map((item) => {
    if (item.id === parentId) {
      return {
        ...item,
        expanded: true,
        children: [...(item.children || []), newChild]
      };
    }
    if (item.children?.length) {
      return {
        ...item,
        children: addTreeChild(item.children, parentId, newChild)
      };
    }
    return item;
  });
}

export function deleteTreeItem(items, targetId) {
  return items
    .filter((item) => item.id !== targetId)
    .map((item) =>
      item.children?.length
        ? { ...item, children: deleteTreeItem(item.children, targetId) }
        : item
    );
}

export function setAllTreeExpanded(items, expanded) {
  return items.map((item) => ({
    ...item,
    expanded,
    children: item.children?.length ? setAllTreeExpanded(item.children, expanded) : []
  }));
}

export const ITEM_TYPES = [
  { id: 'folder', label: 'Folder', color: '#f59e0b' },
  { id: 'function', label: 'Function', color: '#38bdf8' },
  { id: 'file', label: 'File', color: '#94a3b8' },
  { id: 'endpoint', label: 'Endpoint', color: '#34d399' },
  { id: 'table', label: 'Table / Schema', color: '#a78bfa' },
  { id: 'class', label: 'Class / Model', color: '#fb7185' },
  { id: 'module', label: 'Module', color: '#22d3ee' }
];
