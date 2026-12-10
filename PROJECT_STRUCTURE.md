# EcoCoder - Project Structure

## Overview
EcoCoder has been organized into **Frontend** and **Backend** directories for better separation of concerns, scalability, and maintainability.

```
ecocoder/
├── frontend/                 # React/TypeScript frontend application
├── backend/                  # Supabase backend & serverless functions
├── docs/                     # Documentation
├── README.md                 # Main project README
├── ARCHITECTURE.md           # Architecture documentation
└── PROJECT_STRUCTURE.md      # This file
```

---

## 📱 Frontend (`/frontend`)

The React/TypeScript web application for the EcoCoder user interface.

### Structure
```
frontend/
├── src/                      # Source code
│   ├── components/          # Reusable React components
│   │   ├── CodeEditor.tsx   # Code input/output editor
│   │   ├── MetricsCard.tsx  # Metrics display (green score, precision, etc.)
│   │   ├── OptimizationSteps.tsx  # Pipeline steps visualization
│   │   ├── ComparisonView.tsx     # Before/after comparison
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Main optimization page
│   │   ├── Convert.tsx      # Code conversion page
│   │   ├── Impact.tsx       # Environmental impact page
│   │   ├── About.tsx        # About page
│   │   ├── Resources.tsx    # Resources page
│   │   ├── Landing.tsx      # Landing page
│   │   ├── Auth.tsx         # Authentication page
│   ├── lib/                 # Utilities & helpers
│   │   ├── localOptimizer.ts   # Core optimization engine
│   │   ├── supabase.ts      # Supabase client
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # Shared types (CodeMetrics, OptimizationResult, etc.)
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.ts           # Vite build configuration
├── tsconfig.json            # TypeScript config
├── tsconfig.app.json        # App-specific TS config
├── tsconfig.node.json       # Node TS config
├── package.json             # Frontend dependencies
├── postcss.config.js        # PostCSS config
├── tailwind.config.js       # Tailwind CSS config
├── eslint.config.js         # ESLint configuration
└── README.md                # Frontend-specific documentation
```

### Installation & Development

```bash
cd frontend
npm install
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Key Technologies
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide Icons** - Icon library
- **Supabase JS Client** - Backend integration

---

## 🔧 Backend (`/backend`)

Serverless functions and database infrastructure for EcoCoder.

### Structure
```
backend/
├── supabase/                # Supabase configuration
│   ├── functions/           # Serverless functions
│   │   └── optimize-code/   # Main optimization function
│   │       └── index.ts     # Edge function handler
│   ├── migrations/          # Database migrations
│   │   └── 20260203150525_create_code_optimizer_tables.sql
│   └── config.toml          # Supabase config
├── supabase.json            # Supabase project settings
├── schema.sql               # Database schema
├── .env.local              # Local environment variables
└── README.md               # Backend-specific documentation
```

### Database Schema
- `optimization_results` - Stores optimization history
- `code_metrics` - Caches computed metrics
- `users` - User authentication & profiles (via Supabase Auth)

### Serverless Functions
- `optimize-code` - Main optimization API endpoint

### Environment Variables
```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Deployment
```bash
supabase functions deploy optimize-code
supabase db push              # Deploy migrations
```

### Key Technologies
- **Supabase** - PostgreSQL + Auth
- **PostgreSQL** - Database
- **Deno** - Serverless runtime (Edge Functions)

---

## 🌐 Root Configuration Files

### Build & Deployment
- `package.json` - Monorepo-style workspace scripts
- `.github/workflows/` - CI/CD pipelines
- `verify-deployment.sh / .bat` - Deployment verification

### Environment
- `.env` - Environment template
- `.env.example` - Example configuration
- `.env.local` - Local development

### Documentation
- `README.md` - Main project README
- `DOCUMENTATION_INDEX.md` - Full documentation index
- `ARCHITECTURE.md` - System architecture (to be created)
- `DEPLOYMENT_CHECKLIST.md` - Deployment guide

### Utilities
- `sample_python.py` - Example Python code
- `sample_javascript.js` - Example JavaScript code
- `test-supabase.js` - Supabase testing utility
- `process_dataset.js` - Dataset processing script
- `generate_viewer.js` - Viewer generation script

---

## 🔄 Workflow

### Development
1. **Frontend Development**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Backend Development**
   ```bash
   supabase start          # Start local dev server
   supabase functions serve
   ```

### Building
```bash
# Frontend
cd frontend && npm run build

# Backend
supabase functions deploy
```

### Deployment
```bash
# Frontend
cd frontend && npm run build
# Deploy dist/ to hosting (Vercel, Netlify, etc.)

# Backend
supabase link --project-ref your-project
supabase db push
supabase functions deploy
```

---

## 📊 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React + TypeScript | UI Framework |
| **Styling** | Tailwind CSS + PostCSS | Styling |
| **Build** | Vite | Fast bundling |
| **State** | React Hooks | State management |
| **Backend** | Supabase + PostgreSQL | Database & Auth |
| **APIs** | Edge Functions | Serverless compute |
| **Auth** | Supabase Auth | User authentication |

---

## 🚀 Monorepo Scripts (Root `package.json`)

```bash
npm run dev                 # Start frontend dev server
npm run build              # Build frontend
npm run lint               # Lint frontend
npm run preview            # Preview production build
npm run backend:dev        # Start Supabase locally
npm run backend:deploy     # Deploy backend functions
```

---

## 📝 File Organization Best Practices

### Frontend Changes
- Always work in `/frontend` directory
- Update `frontend/package.json` for dependencies
- Add components to `frontend/src/components/`
- Add pages to `frontend/src/pages/`
- Update types in `frontend/src/types/index.ts`

### Backend Changes
- Add migrations to `backend/supabase/migrations/`
- Update functions in `backend/supabase/functions/`
- Update environment in `backend/.env.local`
- Add environment variables to `backend/supabase.json` secrets

---

## 🔗 Communication Between Layers

### Frontend → Backend
- Supabase client calls (`/frontend/src/lib/supabase.ts`)
- Direct function invocation: `supabase.functions.invoke('optimize-code', { body: { code } })`
- Fallback to local optimizer: `optimizeCodeLocally(code)` 

### Backend → Frontend
- REST API responses via Edge Functions
- Real-time subscriptions (if implemented)
- Database queries via Supabase client

---

## 📚 Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase Documentation](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🎯 Next Steps

1. ✅ Separate frontend and backend directories
2. ⭕ Update deployment scripts
3. ⭕ Create Docker configurations (if needed)
4. ⭕ Set up environment-specific builds
5. ⭕ Organize CI/CD pipelines per layer

