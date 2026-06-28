import { GraphNode, GraphConnection } from "./types";

export const NODES: GraphNode[] = [
  {
    id: "search",
    name: "api/users/search.ts",
    type: "route",
    x: 15,
    y: 25,
    info: "Searches database user directory based on query parameters.",
    code: "import { searchUsers } from '@/lib/db/query';\n\nexport async function GET(req) {\n  const url = new URL(req.url);\n  const q = url.searchParams.get('q') || '';\n  const results = await searchUsers(q);\n  return Response.json({ results });\n}",
    fixedCode: "import { searchUsers } from '@/lib/db/query';\n\nexport async function GET(req) {\n  const url = new URL(req.url);\n  const q = url.searchParams.get('q') || '';\n  const results = await searchUsers(q);\n  return Response.json({ results });\n}"
  },
  {
    id: "protect",
    name: "middleware/rateLimit.ts",
    type: "route",
    x: 15,
    y: 75,
    info: "Enforces rate limiting constraints to prevent abuse on search endpoints.",
    code: "import { rateLimit } from '@/lib/rate-limit';\n\nexport async function middleware(req) {\n  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';\n  const allowed = await rateLimit(ip);\n  if (!allowed) {\n    return new Response('Too Many Requests', { status: 429 });\n  }\n}",
    fixedCode: "import { rateLimit } from '@/lib/rate-limit';\n\nexport async function middleware(req) {\n  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';\n  const allowed = await rateLimit(ip);\n  if (!allowed) {\n    return new Response('Too Many Requests', { status: 429 });\n  }\n}"
  },
  {
    id: "query",
    name: "lib/db/query.ts",
    type: "service",
    x: 50,
    y: 50,
    info: "Prepares and executes user lookup operations against the database.",
    code: "import { db } from '@/config/db';\n\nexport async function searchUsers(q) {\n  const sql = `SELECT id, name FROM users WHERE name LIKE '%${q}%'`;\n  return db.execute(sql);\n}",
    fixedCode: "import { db } from '@/config/db';\n\nexport async function searchUsers(q) {\n  const sql = 'SELECT id, name FROM users WHERE name LIKE ?';\n  return db.execute(sql, [`%${q}%`]);\n}"
  },
  {
    id: "user",
    name: "db/models/User.ts",
    type: "db",
    x: 85,
    y: 25,
    info: "Defines structure and properties of the User account records.",
    code: "import { db } from '@/lib/db';\n\nexport const User = db.model('User', {\n  name: String,\n  role: String,\n});",
    fixedCode: "import { db } from '@/lib/db';\n\nexport const User = db.model('User', {\n  name: String,\n  role: String,\n});"
  },
  {
    id: "db",
    name: "config/db.ts",
    type: "config",
    x: 85,
    y: 75,
    info: "Loads pool configuration and credentials for database connections.",
    code: "import { Pool } from 'pg';\n\nexport const db = new Pool({\n  connectionString: process.env.DATABASE_URL,\n});",
    fixedCode: "import { Pool } from 'pg';\n\nexport const db = new Pool({\n  connectionString: process.env.DATABASE_URL,\n});"
  }
];

export const CONNECTIONS: GraphConnection[] = [
  { from: "search", to: "query" },
  { from: "protect", to: "query" },
  { from: "query", to: "db" },
  { from: "search", to: "user" }
];
