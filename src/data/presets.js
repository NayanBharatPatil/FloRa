import { generateId } from '../utils/treeUtils';

function fn(name, type = 'function', note = '', children = [], expanded = false) {
  return {
    id: generateId('fn'),
    name,
    type,
    note,
    expanded,
    children
  };
}

export function createFullStackPreset() {
  const reactId = 'node_react_ui';
  const javaId = 'node_java_core';
  const sqlId = 'node_sql_db';
  const pythonId = 'node_python_ml';
  const dockerId = 'node_docker_ops';

  return {
    name: 'E-Commerce Full-Stack Blueprint',
    description: 'Stage 1 architecture flow showing frontend, Java backend modules, SQL schema, and Python analytics.',
    nodes: [
      {
        id: reactId,
        techId: 'react',
        title: 'React Client',
        role: 'Web Frontend UI',
        x: 50,
        y: 120,
        width: 265,
        treeExpanded: true,
        notes: 'User-facing dashboard, product catalog, cart & checkout.',
        functions: [
          fn('src', 'folder', 'Client source files', [
            fn('pages', 'folder', 'Route views', [
              fn('Home.jsx', 'file', 'Product catalog & search'),
              fn('Checkout.jsx', 'file', 'Payment & summary')
            ], false),
            fn('components', 'folder', 'Reusable UI widgets', [
              fn('Navbar.jsx', 'file', 'Auth menu & cart badge'),
              fn('OrderCard.jsx', 'file', 'Live order status')
            ], false),
            fn('useApi()', 'function', 'Axios/Fetch request hook')
          ], true),
          fn('store', 'module', 'Global auth & cart state')
        ]
      },
      {
        id: javaId,
        techId: 'java',
        title: 'Java Backend',
        role: 'Core REST Server',
        x: 440,
        y: 65,
        width: 295,
        treeExpanded: true,
        notes: 'Handles authentication, orders, inventory rules, and orchestrates DB & Python services.',
        functions: [
          fn('src', 'folder', 'Application source root', [
            fn('controller', 'folder', 'REST API entrypoints', [
              fn('AuthController.java', 'class', 'POST /login, /register'),
              fn('OrderController.java', 'class', 'POST /orders, GET /orders')
            ], true),
            fn('service', 'folder', 'Business logic layer', [
              fn('processOrder()', 'function', 'Validates stock & totals'),
              fn('generateInvoice()', 'function', 'Creates PDF receipt')
            ], false),
            fn('model', 'folder', 'Entities & DTO classes')
          ], true),
          fn('server', 'folder', 'Runtime & middleware', [
            fn('ServerConfig.java', 'file', 'Port 8080, CORS & pools'),
            fn('JwtFilter.java', 'module', 'Token auth interceptor'),
            fn('ErrorHandler.java', 'module', 'Global exception mapping')
          ], true)
        ]
      },
      {
        id: sqlId,
        techId: 'sql',
        title: 'SQL Database',
        role: 'Relational Persistence',
        x: 860,
        y: 35,
        width: 265,
        treeExpanded: true,
        notes: 'Transactional source of truth for users, catalog, and orders.',
        functions: [
          fn('schema', 'folder', 'Core relational tables', [
            fn('users', 'table', 'id, email, password_hash, role'),
            fn('products', 'table', 'id, sku, price, stock_qty'),
            fn('orders', 'table', 'id, user_id, total, status')
          ], true),
          fn('queries', 'folder', 'Procedures & analytics', [
            fn('getMonthlyRevenue()', 'function', 'Aggregated sales report')
          ], false),
          fn('migrations', 'folder', 'Flyway versioned scripts')
        ]
      },
      {
        id: pythonId,
        techId: 'python',
        title: 'Python Service',
        role: 'Recommendations & AI',
        x: 860,
        y: 410,
        width: 265,
        treeExpanded: true,
        notes: 'FastAPI microservice delivering product recommendations and demand forecasting.',
        functions: [
          fn('main.py', 'file', 'FastAPI app server', [
            fn('/recommend', 'endpoint', 'Returns ranked item IDs'),
            fn('/forecast', 'endpoint', 'Predicts next-week demand')
          ], true),
          fn('models', 'folder', 'Training & inference', [
            fn('clean_features()', 'function', 'Normalize event vectors'),
            fn('rank_items()', 'function', 'Score candidate products')
          ], false)
        ]
      },
      {
        id: dockerId,
        techId: 'docker',
        title: 'Docker Compose',
        role: 'Deploy & Networking',
        x: 50,
        y: 455,
        width: 265,
        treeExpanded: false,
        notes: 'Packages all services on an isolated bridge network with persistent SQL volume.',
        functions: [
          fn('Dockerfile', 'file', 'Multi-stage Java & UI builds'),
          fn('docker-compose.yml', 'file', 'Service ports & env vars'),
          fn('volumes', 'folder', 'Persistent database mount')
        ]
      }
    ],
    edges: [
      { id: 'edge_1', source: reactId, target: javaId, label: 'REST / JSON', animated: true, style: 'solid', color: '#38bdf8' },
      { id: 'edge_2', source: javaId, target: sqlId, label: 'JDBC / SQL', animated: true, style: 'solid', color: '#22d3ee' },
      { id: 'edge_3', source: javaId, target: pythonId, label: 'HTTP / AI', animated: true, style: 'dashed', color: '#60a5fa' },
      { id: 'edge_4', source: pythonId, target: sqlId, label: 'Read Replica', animated: false, style: 'dashed', color: '#a78bfa' },
      { id: 'edge_5', source: dockerId, target: javaId, label: 'Hosts', animated: false, style: 'dotted', color: '#94a3b8' }
    ]
  };
}

export function createPythonPipelinePreset() {
  const apiId = 'node_py_ingest';
  const pyId = 'node_py_core';
  const sqlId = 'node_pg_store';
  const aiId = 'node_ai_layer';
  const uiId = 'node_dash_ui';

  return {
    name: 'Python AI & SQL Pipeline',
    description: 'Data ingestion, LLM processing, PostgreSQL storage, and live React dashboard.',
    nodes: [
      {
        id: apiId,
        techId: 'api',
        title: 'Data Collector',
        role: 'External Webhooks',
        x: 80,
        y: 190,
        width: 250,
        treeExpanded: true,
        notes: 'Receives raw events from third-party APIs.',
        functions: [
          fn('/webhooks/events', 'endpoint', 'POST raw JSON payloads'),
          fn('verifySignature()', 'function', 'HMAC validation')
        ]
      },
      {
        id: pyId,
        techId: 'python',
        title: 'Python ETL',
        role: 'Clean & Transform',
        x: 410,
        y: 130,
        width: 265,
        treeExpanded: true,
        notes: 'Validates, deduplicates, and batches records.',
        functions: [
          fn('pipeline', 'folder', 'ETL stages', [
            fn('extract()', 'function', 'Pull queued events'),
            fn('transform()', 'function', 'Normalize schema & types'),
            fn('load()', 'function', 'Bulk upsert to Postgres')
          ], true),
          fn('scheduler.py', 'file', 'Runs cron every 5 min')
        ]
      },
      {
        id: aiId,
        techId: 'ai',
        title: 'LLM Summarizer',
        role: 'Classification Engine',
        x: 410,
        y: 390,
        width: 260,
        treeExpanded: true,
        notes: 'Tags incoming records and generates concise summaries.',
        functions: [
          fn('prompts', 'folder', 'Structured prompt templates'),
          fn('classify()', 'function', 'Assign category & priority')
        ]
      },
      {
        id: sqlId,
        techId: 'postgresql',
        title: 'PostgreSQL',
        role: 'Warehouse DB',
        x: 760,
        y: 130,
        width: 255,
        treeExpanded: true,
        notes: 'Stores normalized events and AI tags.',
        functions: [
          fn('tables', 'folder', 'Schema', [
            fn('raw_events', 'table', 'Incoming event logs'),
            fn('insights', 'table', 'Tagged summaries & scores')
          ], true)
        ]
      },
      {
        id: uiId,
        techId: 'react',
        title: 'Analytics UI',
        role: 'Live Dashboard',
        x: 760,
        y: 385,
        width: 255,
        treeExpanded: false,
        notes: 'Charts, filters, and export tools.',
        functions: [
          fn('OverviewPage', 'file', 'KPI cards & trend charts'),
          fn('AlertsPanel', 'file', 'Priority feed')
        ]
      }
    ],
    edges: [
      { id: 'p_e1', source: apiId, target: pyId, label: 'JSON Stream', animated: true, style: 'solid', color: '#a78bfa' },
      { id: 'p_e2', source: pyId, target: aiId, label: 'Batch Text', animated: true, style: 'dashed', color: '#e879f9' },
      { id: 'p_e3', source: pyId, target: sqlId, label: 'Bulk Upsert', animated: true, style: 'solid', color: '#818cf8' },
      { id: 'p_e4', source: aiId, target: sqlId, label: 'Save Tags', animated: true, style: 'dashed', color: '#38bdf8' },
      { id: 'p_e5', source: sqlId, target: uiId, label: 'Query API', animated: true, style: 'solid', color: '#22d3ee' }
    ]
  };
}

export function createBlankPreset() {
  return {
    name: 'Untitled Project Blueprint',
    description: 'Drag 3D tech modules from the left palette onto the canvas to design your project flow.',
    nodes: [],
    edges: []
  };
}

export const PRESET_LIST = [
  { id: 'fullstack', label: 'Full-Stack (React + Java + SQL + Python)', create: createFullStackPreset },
  { id: 'python_ai', label: 'Python AI & SQL Pipeline', create: createPythonPipelinePreset },
  { id: 'blank', label: 'Blank Canvas', create: createBlankPreset }
];
