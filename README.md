# FlowForge 3D — Reusable Stage 1 Architecture Flowchart

A modular **React + Vite** mini-project for planning **Stage 1** of any software project using **glossy 3D isometric technology logos** (Java, Python, SQL, React, Node.js, Spring Boot, MongoDB, PostgreSQL, Docker, etc.) and **expandable function / sub-function trees** (e.g., `Java -> src -> controller, service, model` and `server -> ServerConfig.java, JwtFilter.java`).

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Reuse in Other Projects

Every project architecture is represented as a portable JSON blueprint:

```json
{
  "name": "My Project Blueprint",
  "description": "Stage 1 flow",
  "nodes": [
    {
      "id": "node_java",
      "techId": "java",
      "title": "Java Backend",
      "role": "Core REST Server",
      "x": 420,
      "y": 100,
      "width": 290,
      "treeExpanded": true,
      "functions": [
        {
          "id": "fn_src",
          "name": "src",
          "type": "folder",
          "expanded": true,
          "children": [
            { "id": "fn_ctrl", "name": "controller", "type": "folder", "children": [] }
          ]
        }
      ]
    }
  ],
  "edges": [
    { "id": "e1", "source": "node_ui", "target": "node_java", "label": "REST / JSON", "style": "solid", "animated": true }
  ]
}
```

Use **Export JSON** / **Import** in the toolbar to save a separate `.json` blueprint file per project, or copy `src/components/TechLogo3D.jsx`, `src/components/FlowCanvas.jsx`, and `src/data/techCatalog.js` directly into another React project.

## Controls

- **Drag** any 3D tech block from the left palette onto the canvas (or click it to add).
- **Drag** a node's header to reposition (optional snap-to-grid).
- **Drag** from a node's side port dot to another node's port to connect them.
- **Double-click** any function or sub-function to rename; hover and click **+** to nest deeper.
- **Scroll** to zoom toward the cursor; drag empty canvas to pan.
- **Ctrl+Z / Ctrl+Y** to undo/redo; **Delete** to remove the selected node or connection.
