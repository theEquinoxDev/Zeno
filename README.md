# Zeno

Zeno is a browser-based engineering simulation platform where developers debug realistic company codebases, submit targeted patches, and receive structured AI code reviews.

Instead of isolated algorithmic puzzles, Zeno drops developers into multi-file repositories with production breakage context, narrative history, and hidden architectural implications, then evaluates their unified diffs like a senior engineer reviewing a pull request.

---

## Core Workflow

1. **Authentication & Onboarding**: Sign in via GitHub OAuth, Google OAuth, or email/password with OTP verification, then choose an engineering track and tech stack.
2. **Issue Briefing**: Review the production breakage story, impact summary, surface bug description, and involved files before opening the workspace.
3. **In-Browser Workspace**: Edit files in a multi-tab Monaco Editor (`@monaco-editor/react`) backed by Zustand state, 30-second autosave via diff patches (`diff-match-patch`), localStorage backup, and reset-to-original support.
4. **Patch Submission**: Compute unified diffs client/server-side (`diff`) against immutable repository base files (up to 3 attempts per assignment, subject to daily plan limits).
5. **AI Code Review**: Evaluate the submitted diff through the Vercel AI Gateway (`ai`), storing a 4-part review, weighted score breakdown (`0–10`), and interview pass likelihood.
6. **Progression & Public Profile**: Track rolling average score, level progression (`BEGINNER` -> `JUNIOR` -> `MID` -> `SENIOR` -> `EXPERT`), score history, and a public developer profile (`/u/[username]`).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Lucide React |
| Code Editor | Monaco Editor (`@monaco-editor/react`) |
| State & Diffs | Zustand, `diff`, `diff-match-patch` |
| Database & ORM | PostgreSQL (Neon), Prisma ORM 7 (`@prisma/adapter-pg`) |
| Authentication | NextAuth.js v4 (GitHub, Google, Credentials + `bcryptjs`) |
| AI Gateway | Vercel AI SDK (`ai`) via Vercel AI Gateway (`google/gemini-4-hydrogen` default) |
| Email | Resend |
| Validation | Zod |

---

## Seeded Simulation Catalog

The seed dataset in `prisma/parsed_data.json` includes **22 repositories** and **111 issues** spanning 5 difficulty tiers (`BEGINNER`, `JUNIOR`, `MID`, `SENIOR`, `EXPERT`):

- **Frontend / Full-Stack TypeScript & Node.js (`REACT_NODE` — 17 repositories)**:
  `SPENDWISE API`, `ROSTER`, `PULSEBOARD`, `NOTELO`, `LAUNCHY`, `LINKSNAP`, `FORMLY`, `TRACKR`, `SNIPPR`, `VAULTPAY`, `DOCUFLOW`, `GRIDBOARD`, `DASHIFY`, `PIXLR`, `FLOWKIT`, `STATSY`, `CARDY`
- **Backend / Full-Stack Python (`PYTHON_FASTAPI` — 5 repositories)**:
  `HIREFLOW`, `LEARNLY`, `INVOICR`, `EVENTPILOT`, `CREWBASE`

---

## Project Structure

```text
zeno/
├── prisma/
│   ├── schema.prisma          # Database models, enums, and indexes
│   ├── seed.ts                # Idempotent seed script for repos and issues
│   └── parsed_data.json       # Pre-parsed catalog (22 repos, 111 issues)
├── src/
│   ├── app/
│   │   ├── (auth)/login/      # Sign-in and registration UI
│   │   ├── (app)/onboarding/  # Track and stack selection flow
│   │   ├── (app)/(protected)/ # Dashboard, issues, editor, submissions, profile, settings
│   │   ├── api/               # NextAuth, editor, issues, submissions, evaluation, waitlist
│   │   ├── blog/              # Editorial articles
│   │   ├── u/[username]/      # Public developer profile
│   │   └── page.tsx           # Landing page
│   ├── components/            # UI, auth, editor, evaluation, issue, layout, landing
│   ├── hooks/                 # Autosave and local backup hooks
│   ├── lib/
│   │   ├── ai/                # Vercel AI Gateway provider, prompts, parser, evaluator
│   │   ├── billing/           # Subscription plan entitlements
│   │   ├── editor/            # Diff and patch utilities
│   │   ├── issues/            # Validation and eligibility helpers
│   │   ├── scoring/           # Score progress and level calculation
│   │   ├── services/          # Domain services
│   │   └── validation/        # Zod schemas
│   ├── stores/                # Zustand editor store
│   └── types/                 # Shared TypeScript definitions
└── .env.example               # Environment variable template
```

---

## Local Development Setup

### 1. Prerequisites

- Node.js 20+
- PostgreSQL database (such as Neon)
- Vercel AI Gateway API key
- GitHub and/or Google OAuth credentials
- Resend API key (for OTP, password reset, and waitlist emails)

### 2. Install Dependencies

```bash
npm install
```

This runs `postinstall` (`prisma generate`) automatically to generate the Prisma Client into `src/generated/prisma`.

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Secret used to sign NextAuth sessions |
| `NEXTAUTH_URL` | Base URL for NextAuth callbacks (e.g. `http://localhost:3000`) |
| `GITHUB_CLIENT_ID` | GitHub OAuth app client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `RESEND_API_KEY` | Resend API key for transactional email |
| `RESEND_FROM_EMAIL` | Verified sender address |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for metadata and canonical links |
| `AI_GATEWAY_API_KEY` | Vercel AI Gateway API key |
| `AI_MODEL` | Gateway model slug (default: `google/gemini-4-hydrogen`) |
| `AI_TEMPERATURE` | Evaluation sampling temperature (default: `0.3`) |
| `AI_MAX_TOKENS` | Output token limit for evaluations (default: `1800`) |

### 4. Push Schema and Seed the Database

```bash
npx prisma db push
npm run db:seed
```

`npm run db:seed` reads `prisma/parsed_data.json` and upserts all 22 repositories and 111 issues safely.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |
| `npm run db:seed` | Seed repositories and issues from `prisma/parsed_data.json` |

---

## Evaluation Pipeline

1. Submissions are hashed (`SHA-256`) per issue and checked against both an in-memory cache and the `EvaluationCache` table to avoid duplicate AI calls.
2. Uncached submissions are sent through `getGatewayModel()` in `src/lib/ai/provider.ts` via the Vercel AI SDK (`ai`), allowing model switching solely via `AI_MODEL`.
3. Responses are parsed into four structured sections (`correctAspects`, `specificIssues`, `strongerApproach`, `alternativeApproach`), four `0–10` rubric scores (`correctness`, `approach`, `depth`, `style`), overall weighted score, and interview pass likelihood.
4. Completing an evaluation updates the user's rolling average, level, and permanent `ScoreHistory` inside a Prisma transaction.

---

## License

MIT
