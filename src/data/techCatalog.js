export const TECH_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'database', label: 'Database' },
  { id: 'data', label: 'AI & Data' },
  { id: 'devops', label: 'Infra' }
];

export const TECH_CATALOG = [
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    accent: '#f97316',
    topColor: '#fb923c',
    bottomColor: '#c2410c',
    sideColor: '#7c2d12',
    glow: 'rgba(249, 115, 22, 0.42)',
    defaultRole: 'Core Backend Service',
    defaultFunctions: [
      {
        name: 'src',
        type: 'folder',
        note: 'Main application source code',
        expanded: true,
        children: [
          { name: 'controller', type: 'folder', note: 'REST controllers & routes', expanded: false, children: [
            { name: 'AuthController.java', type: 'class', note: 'Login & JWT token issuance' },
            { name: 'OrderController.java', type: 'class', note: 'Create / fetch orders' }
          ]},
          { name: 'service', type: 'folder', note: 'Business logic layer', expanded: false, children: [
            { name: 'processOrder()', type: 'function', note: 'Validates & saves orders' }
          ]},
          { name: 'model', type: 'folder', note: 'Entity & DTO definitions' }
        ]
      },
      {
        name: 'server',
        type: 'folder',
        note: 'Embedded HTTP server & config',
        expanded: true,
        children: [
          { name: 'ServerConfig.java', type: 'file', note: 'Port, CORS & thread pool' },
          { name: 'JwtFilter.java', type: 'module', note: 'Request authentication filter' }
        ]
      }
    ]
  },
  {
    id: 'python',
    name: 'Python',
    category: 'data',
    accent: '#3b82f6',
    topColor: '#60a5fa',
    bottomColor: '#1d4ed8',
    sideColor: '#1e3a8a',
    glow: 'rgba(59, 130, 246, 0.42)',
    defaultRole: 'AI / Automation Engine',
    defaultFunctions: [
      {
        name: 'app.py',
        type: 'file',
        note: 'FastAPI / Flask entry point',
        expanded: true,
        children: [
          { name: '/predict', type: 'endpoint', note: 'Returns ML predictions' },
          { name: '/health', type: 'endpoint', note: 'Service health check' }
        ]
      },
      {
        name: 'pipeline',
        type: 'folder',
        note: 'Data processing & models',
        expanded: false,
        children: [
          { name: 'preprocess()', type: 'function', note: 'Clean & normalize input' },
          { name: 'train_model()', type: 'function', note: 'Fit & persist weights' }
        ]
      },
      { name: 'utils', type: 'folder', note: 'Shared helpers & logging' }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'database',
    accent: '#06b6d4',
    topColor: '#22d3ee',
    bottomColor: '#0e7490',
    sideColor: '#164e63',
    glow: 'rgba(6, 182, 212, 0.42)',
    defaultRole: 'Relational Database',
    defaultFunctions: [
      {
        name: 'schema',
        type: 'folder',
        note: 'Core relational tables',
        expanded: true,
        children: [
          { name: 'users', type: 'table', note: 'id, name, email, role' },
          { name: 'orders', type: 'table', note: 'id, user_id, total, status' },
          { name: 'products', type: 'table', note: 'id, title, price, stock' }
        ]
      },
      {
        name: 'queries',
        type: 'folder',
        note: 'Views & stored procedures',
        expanded: false,
        children: [
          { name: 'getMonthlySales()', type: 'function', note: 'Aggregate revenue view' }
        ]
      },
      { name: 'migrations', type: 'folder', note: 'Versioned DDL scripts' }
    ]
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    accent: '#38bdf8',
    topColor: '#7dd3fc',
    bottomColor: '#0284c7',
    sideColor: '#0c4a6e',
    glow: 'rgba(56, 189, 248, 0.42)',
    defaultRole: 'Frontend UI Client',
    defaultFunctions: [
      {
        name: 'src',
        type: 'folder',
        note: 'UI components & hooks',
        expanded: true,
        children: [
          { name: 'components', type: 'folder', note: 'Reusable widgets' },
          { name: 'pages', type: 'folder', note: 'Dashboard, Checkout, Login' },
          { name: 'hooks', type: 'folder', note: 'useAuth(), useApi()' }
        ]
      },
      { name: 'state', type: 'module', note: 'Context / Redux store' }
    ]
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    accent: '#22c55e',
    topColor: '#4ade80',
    bottomColor: '#15803d',
    sideColor: '#14532d',
    glow: 'rgba(34, 197, 94, 0.42)',
    defaultRole: 'API Gateway / Runtime',
    defaultFunctions: [
      {
        name: 'routes',
        type: 'folder',
        note: 'Express HTTP endpoints',
        expanded: true,
        children: [
          { name: 'GET /api/users', type: 'endpoint', note: 'Fetch user list' },
          { name: 'POST /api/auth', type: 'endpoint', note: 'Authenticate user' }
        ]
      },
      { name: 'middleware', type: 'folder', note: 'Rate limit, CORS, auth' },
      { name: 'server.js', type: 'file', note: 'Bootstrap & listener' }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    accent: '#eab308',
    topColor: '#facc15',
    bottomColor: '#a16207',
    sideColor: '#713f12',
    glow: 'rgba(234, 179, 8, 0.42)',
    defaultRole: 'Client / Script Logic',
    defaultFunctions: [
      { name: 'handlers', type: 'folder', note: 'Event listeners & actions' },
      { name: 'validators.js', type: 'file', note: 'Form & payload validation' },
      { name: 'apiClient.js', type: 'module', note: 'Fetch wrapper with retries' }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    accent: '#2563eb',
    topColor: '#60a5fa',
    bottomColor: '#1e40af',
    sideColor: '#1e3a8a',
    glow: 'rgba(37, 99, 235, 0.42)',
    defaultRole: 'Typed Application Layer',
    defaultFunctions: [
      { name: 'types', type: 'folder', note: 'Shared interfaces & DTOs' },
      { name: 'services', type: 'folder', note: 'Typed API clients' },
      { name: 'index.ts', type: 'file', note: 'Module entry export' }
    ]
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'backend',
    accent: '#65a30d',
    topColor: '#a3e635',
    bottomColor: '#4d7c0f',
    sideColor: '#365314',
    glow: 'rgba(132, 204, 22, 0.42)',
    defaultRole: 'Microservice Framework',
    defaultFunctions: [
      { name: 'controllers', type: 'folder', note: '@RestController handlers' },
      { name: 'repositories', type: 'folder', note: 'JPA data repositories' },
      { name: 'application.yml', type: 'file', note: 'Profiles & datasource' }
    ]
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    accent: '#10b981',
    topColor: '#34d399',
    bottomColor: '#047857',
    sideColor: '#064e3b',
    glow: 'rgba(16, 185, 129, 0.42)',
    defaultRole: 'NoSQL Document Store',
    defaultFunctions: [
      {
        name: 'collections',
        type: 'folder',
        expanded: true,
        children: [
          { name: 'sessions', type: 'table', note: 'Active user tokens' },
          { name: 'events', type: 'table', note: 'Audit & telemetry logs' }
        ]
      },
      { name: 'indexes', type: 'module', note: 'TTL & compound indexes' }
    ]
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    accent: '#6366f1',
    topColor: '#818cf8',
    bottomColor: '#4338ca',
    sideColor: '#312e81',
    glow: 'rgba(99, 102, 241, 0.42)',
    defaultRole: 'Primary RDBMS',
    defaultFunctions: [
      { name: 'public', type: 'folder', note: 'Primary schema tables' },
      { name: 'indexes', type: 'module', note: 'B-Tree & GIN indexes' },
      { name: 'triggers', type: 'function', note: 'Audit & timestamp hooks' }
    ]
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    accent: '#ef4444',
    topColor: '#f87171',
    bottomColor: '#b91c1c',
    sideColor: '#7f1d1d',
    glow: 'rgba(239, 68, 68, 0.42)',
    defaultRole: 'In-Memory Cache & Queue',
    defaultFunctions: [
      { name: 'cacheKeys', type: 'table', note: 'Hot read caching' },
      { name: 'pubSub', type: 'module', note: 'Realtime event channels' },
      { name: 'rateLimit()', type: 'function', note: 'Sliding window limiter' }
    ]
  },
  {
    id: 'htmlcss',
    name: 'HTML / CSS',
    category: 'frontend',
    accent: '#f43f5e',
    topColor: '#fb7185',
    bottomColor: '#be123c',
    sideColor: '#881337',
    glow: 'rgba(244, 63, 94, 0.42)',
    defaultRole: 'Markup & Styling',
    defaultFunctions: [
      { name: 'index.html', type: 'file', note: 'Document shell' },
      { name: 'styles', type: 'folder', note: 'Theme variables & layout' }
    ]
  },
  {
    id: 'api',
    name: 'REST API',
    category: 'backend',
    accent: '#8b5cf6',
    topColor: '#a78bfa',
    bottomColor: '#6d28d9',
    sideColor: '#4c1d95',
    glow: 'rgba(139, 92, 246, 0.42)',
    defaultRole: 'API Interface Layer',
    defaultFunctions: [
      { name: '/v1/auth', type: 'endpoint', note: 'Login, register, refresh' },
      { name: '/v1/items', type: 'endpoint', note: 'CRUD resource endpoints' },
      { name: 'openapi.yaml', type: 'file', note: 'API specification' }
    ]
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    accent: '#0ea5e9',
    topColor: '#38bdf8',
    bottomColor: '#0369a1',
    sideColor: '#0c4a6e',
    glow: 'rgba(14, 165, 233, 0.42)',
    defaultRole: 'Container Runtime',
    defaultFunctions: [
      { name: 'Dockerfile', type: 'file', note: 'Multi-stage build recipe' },
      { name: 'docker-compose.yml', type: 'file', note: 'Local service stack' },
      { name: 'volumes', type: 'folder', note: 'Persistent DB mounts' }
    ]
  },
  {
    id: 'git',
    name: 'Git / CI',
    category: 'devops',
    accent: '#ea580c',
    topColor: '#fb923c',
    bottomColor: '#9a3412',
    sideColor: '#7c2d12',
    glow: 'rgba(234, 88, 12, 0.42)',
    defaultRole: 'Version Control & CI/CD',
    defaultFunctions: [
      { name: 'workflows', type: 'folder', note: 'Test, build & deploy jobs' },
      { name: 'branches', type: 'module', note: 'main / dev / feature-*' }
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud',
    category: 'devops',
    accent: '#14b8a6',
    topColor: '#2dd4bf',
    bottomColor: '#0f766e',
    sideColor: '#134e4a',
    glow: 'rgba(20, 184, 166, 0.42)',
    defaultRole: 'Hosting & Storage',
    defaultFunctions: [
      { name: 'compute', type: 'module', note: 'Auto-scaled containers' },
      { name: 'buckets', type: 'folder', note: 'Static assets & uploads' },
      { name: 'monitoring', type: 'module', note: 'Logs & alerts' }
    ]
  },
  {
    id: 'cpp',
    name: 'C / C++',
    category: 'backend',
    accent: '#64748b',
    topColor: '#94a3b8',
    bottomColor: '#334155',
    sideColor: '#1e293b',
    glow: 'rgba(100, 116, 139, 0.42)',
    defaultRole: 'Native Engine',
    defaultFunctions: [
      { name: 'include', type: 'folder', note: 'Header declarations' },
      { name: 'src', type: 'folder', note: 'Core implementation' },
      { name: 'CMakeLists.txt', type: 'file', note: 'Build configuration' }
    ]
  },
  {
    id: 'ai',
    name: 'AI / LLM',
    category: 'data',
    accent: '#d946ef',
    topColor: '#e879f9',
    bottomColor: '#a21caf',
    sideColor: '#701a75',
    glow: 'rgba(217, 70, 239, 0.42)',
    defaultRole: 'Intelligent Model Layer',
    defaultFunctions: [
      { name: 'prompts', type: 'folder', note: 'System & task templates' },
      { name: 'embeddings', type: 'module', note: 'Vector index & retrieval' },
      { name: 'infer()', type: 'function', note: 'Generate structured output' }
    ]
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'devops',
    accent: '#f59e0b',
    topColor: '#fbbf24',
    bottomColor: '#b45309',
    sideColor: '#78350f',
    glow: 'rgba(245, 158, 11, 0.42)',
    defaultRole: 'Auth & BaaS Platform',
    defaultFunctions: [
      { name: 'auth', type: 'module', note: 'OAuth & email sign-in' },
      { name: 'firestore', type: 'table', note: 'Realtime document sync' },
      { name: 'functions', type: 'folder', note: 'Serverless triggers' }
    ]
  },
  {
    id: 'custom',
    name: 'Custom Module',
    category: 'backend',
    accent: '#94a3b8',
    topColor: '#cbd5e1',
    bottomColor: '#475569',
    sideColor: '#1e293b',
    glow: 'rgba(148, 163, 184, 0.36)',
    defaultRole: 'Project Component',
    defaultFunctions: [
      { name: 'module', type: 'folder', note: 'Add your sub-functions' }
    ]
  }
];

export const TECH_MAP = Object.fromEntries(TECH_CATALOG.map((tech) => [tech.id, tech]));

export function getTech(id) {
  return TECH_MAP[id] || TECH_MAP.custom;
}
