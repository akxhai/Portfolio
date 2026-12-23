import type { Project } from '@/src/types/content';

export const projects: Project[] = [
  {
    slug: 'querycraft',
    index: '01',
    title: 'Querycraft',
    subtitle: 'AI-powered natural language to SQL analytics platform',
    summary:
      'Translates plain-English analytical questions into validated, read-only SQLite queries using Gemini, SQLGlot AST parsing, and structured evaluation checks.',
    category: 'AI/ML',
    role: 'Full-stack architecture & backend safety',
    year: '2026',
    status: 'Case study',
    featured: true,
    stack: ['FastAPI', 'React', 'Gemini', 'SQLGlot', 'SQLite'],
    tags: ['Natural language to SQL', 'Validation', 'Security', 'Evaluation'],
    coverImage: '/src/assets/images/project_querycraft_1798021887989.jpg',
    coverAlt:
      'Minimalist dark isometric visual representing structured SQL syntax validation pathways',
    problem:
      'Allowing users to ask questions directly against a relational database with an LLM introduces immediate reliability and safety risks: hallucinated table names, expensive or malformed queries, and the danger of mutating statements reaching the database engine.',
    solution:
      'Querycraft separates language generation from query execution. Gemini produces a candidate SQL query from a curated schema context, SQLGlot parses the abstract syntax tree to verify structure and block forbidden operations, and SQLite runs only approved queries through a strict read-only connection.',
    architecture: [
      {
        title: '01. Schema context assembly',
        description:
          'Extracts table structures, column types, and relationships from SQLite so the generation prompt stays grounded in the actual database schema.',
      },
      {
        title: '02. Candidate query generation',
        description:
          'FastAPI sends the user question and scoped schema context to Gemini and receives structured output containing the candidate SQL statement.',
      },
      {
        title: '03. SQLGlot AST validation',
        description:
          'Parses the generated SQL into an abstract syntax tree to allow only read-only SELECT statements, reject multi-statement payloads, and verify referenced tables and columns.',
      },
      {
        title: '04. Read-only execution & review',
        description:
          'Executes validated SQL against SQLite opened in read-only mode, returning tabular results alongside the exact SQL query so users can inspect how each answer was derived.',
      },
    ],
    engineeringDecisions: [
      {
        label: 'AST parsing over regex filtering',
        detail:
          'Keyword blocklists fail on comments, casing quirks, and nested queries. Parsing with SQLGlot inspects the actual syntax tree before any query touches SQLite.',
      },
      {
        label: 'Defense in depth at the storage layer',
        detail:
          'Even after application-level validation, SQLite connections are opened in read-only mode so write operations cannot succeed structurally.',
      },
      {
        label: 'Evaluation-friendly pipeline',
        detail:
          'Decoupling prompt assembly, AST validation, and execution lets each stage be tested independently against representative question-to-SQL cases.',
      },
    ],
    securityOrValidation: [
      'Restricts execution to single, read-only SELECT queries.',
      'Blocks DDL and DML statements (DROP, DELETE, UPDATE, INSERT, ALTER, PRAGMA writes).',
      'Rejects stacked multi-statement payloads and unrecognized identifiers during validation.',
      'Surfaces the generated SQL transparently alongside query results for human verification.',
    ],
    learnings: [
      'Reliable AI features depend more on deterministic guardrails around the model than on prompt wording alone.',
      'Inspectable intermediate outputs — showing the generated SQL beside the result — build far more user trust than opaque answers.',
      'Separating parsing, validation, and database execution simplifies debugging when generation fails on ambiguous questions.',
    ],
  },
  {
    slug: 'enerdome',
    index: '02',
    title: 'EnerDome',
    subtitle: 'Simulation-based smart-home energy analytics platform',
    summary:
      'Models residential appliance electricity consumption with Python and Pandas, exposing analytics, behaviour summaries, and anomaly detection through a FastAPI and React interface.',
    category: 'Data Analytics',
    role: 'Data modeling, backend API & frontend UI',
    year: '2026',
    status: 'Case study',
    featured: true,
    stack: ['Python', 'Pandas', 'FastAPI', 'React', 'SQLite'],
    tags: ['Time-series analytics', 'Simulation', 'Appliance behaviour', 'Anomaly detection'],
    coverImage: '/src/assets/images/project_enerdome_1798021888662.jpg',
    coverAlt:
      'Minimalist dark architectural cross-section representing smart-home energy analytics',
    problem:
      'Understanding residential electricity usage requires more than monthly utility totals. Without appliance-level visibility and baseline patterns, it is difficult to spot abnormal spikes, standby drift, or overlapping high-load windows.',
    solution:
      'EnerDome simulates structured appliance-level energy records in Python and Pandas, stores historical runs in SQLite, serves aggregated insights via FastAPI, and surfaces appliance behaviour and flagged anomalies in a React interface.',
    architecture: [
      {
        title: '01. Consumption simulation engine',
        description:
          'Generates repeatable time-series load profiles representing typical residential appliance schedules, baseline draws, and injected irregularity scenarios.',
      },
      {
        title: '02. Pandas aggregation & analysis',
        description:
          'Computes rolling consumption summaries, peak usage windows, per-appliance contribution shares, and comparative baseline statistics.',
      },
      {
        title: '03. Anomaly detection layer',
        description:
          'Identifies readings that deviate substantially from expected appliance profiles or schedule windows, tagging events with context for review.',
      },
      {
        title: '04. FastAPI service & React dashboard',
        description:
          'Persists simulated datasets and summaries in SQLite, serving structured JSON endpoints to a React interface focused on clear load exploration.',
      },
    ],
    engineeringDecisions: [
      {
        label: 'Simulation-first dataset design',
        detail:
          'Using transparent synthetic profiles makes anomaly detection behaviour verifiable because unusual appliance spikes are reproducible and clearly labeled.',
      },
      {
        label: 'Pre-aggregated analytical responses',
        detail:
          'Computing rollups and summaries in Pandas on the backend keeps React views responsive and prevents duplicating transformation logic in the client.',
      },
      {
        label: 'Lightweight relational storage',
        detail:
          'SQLite provides zero-infrastructure persistence for local experimentation, historical simulation snapshots, and structured query filtering.',
      },
    ],
    securityOrValidation: [
      'Validates simulation parameters and query filters on the backend using typed FastAPI request schemas.',
      'Flags anomalous events with contextual baseline comparisons instead of isolated opaque numbers.',
      'Keeps raw generated records clearly separated from derived summary tables.',
    ],
    learnings: [
      'Time-series anomaly detection becomes far easier to reason about once normal appliance schedules are modeled cleanly first.',
      'Consistent timestamp indexing and aggregation granularity in Pandas prevent subtle chart mismatches on the frontend.',
      'Keeping data processing deterministic makes both UI debugging and model evaluation significantly faster.',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
