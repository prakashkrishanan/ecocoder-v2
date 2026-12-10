# Eco-Efficient Code Optimizer

A fully local, eco-efficient code optimization system that detects code smells, analyzes code efficiency, and generates optimized code with fewer lines while preserving identical functionality.

## Features

### Core Capabilities
- **Automatic Language Detection**: Supports Python, JavaScript, Java, and PHP
- **AST-Based Analysis**: Lexical analysis, tokenization, and Abstract Syntax Tree construction
- **Code Smell Detection**: Identifies nested loops, long lines, complex conditionals, and more
- **Heuristic Pre-filtering**: Reduces CPU and memory usage by skipping non-suspicious code
- **Semantic Analysis**: Lightweight embeddings for deep code understanding

### Optimization Techniques
- **Constant Folding**: Pre-compute constant expressions
- **Dead Code Elimination**: Remove unused code and comments
- **Common Subexpression Elimination (CSE)**: Eliminate redundant calculations
- **Loop Optimization**: Loop invariant code motion, strength reduction
- **Code Deduplication**: Remove duplicate code patterns
- **Control Flow Simplification**: Streamline execution paths

### Metrics & Transparency
- **Model Confidence Metrics**: Precision, Recall, F1-Score
- **Execution Complexity**: Big O notation analysis
- **Memory Usage**: Estimated memory consumption
- **Line Reduction**: Percentage of code reduced
- **Step-by-Step Pipeline**: Full transparency of optimization process

### Visualizations
- **AST Visualization**: Hierarchical view of code structure
- **Control Flow Graph (CFG)**: Execution path visualization
- **Before/After Comparison**: Side-by-side code and metrics comparison
- **Impact Analysis**: Visual progress bars showing improvements

## Setup

### Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser

### Full Setup Instructions

For detailed setup and deployment instructions, see [SETUP.md](SETUP.md)

### Verification

Run the verification script to check your setup:

**Windows:**
```bash
verify-deployment.bat
```

**macOS/Linux:**
```bash
bash verify-deployment.sh
```

## Troubleshooting

### Common Issues

**"Failed to send a request to the Edge Function"**
- Ensure `.env.local` has correct Supabase credentials
- Verify Edge Function is deployed: `supabase functions list`
- Check function secrets are set in Supabase dashboard
- See [SETUP.md](SETUP.md#troubleshooting) for detailed solutions

**"Missing Supabase environment variables"**
- Copy `.env.example` to `.env.local`: `cp .env.example .env.local`
- Fill in your actual Supabase project credentials
- Restart the development server

**Database tables not found**
- Run migrations: `supabase link --project-ref your-project-id`
- Then: `supabase migration up`
- Or manually execute the SQL in [Supabase Dashboard](https://app.supabase.com)

### Debug Commands

Check Edge Function logs:
```bash
supabase functions logs optimize-code --limit 50
```

List deployed functions:
```bash
supabase functions list
```

Check function details:
```bash
supabase functions info optimize-code
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types

### Project Structure

```
src/
├── components/          # React components
│   ├── CodeEditor.tsx
│   ├── ComparisonView.tsx
│   ├── MetricsCard.tsx
│   ├── OptimizationSteps.tsx
│   └── VisualizationPanel.tsx
├── lib/
│   └── supabase.ts      # Supabase client configuration
├── types/
│   └── index.ts         # TypeScript type definitions
└── App.tsx              # Main application component

supabase/
├── functions/
│   └── optimize-code/   # Edge Function (serverless backend)
│       └── index.ts
└── migrations/          # Database migration files
    └── 20260203150525_create_code_optimizer_tables.sql
```

### Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Supabase Edge Functions (Deno)
- **Database**: PostgreSQL (via Supabase)
- **UI Components**: Lucide React Icons
- **Code Editor**: Custom React component with syntax highlighting

## Deployment

### Deploy to Production

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy Edge Function:**
   ```bash
   supabase functions deploy optimize-code --no-verify
   ```

3. **Deploy frontend** to your hosting provider:
   - Vercel: `vercel deploy`
   - Netlify: `netlify deploy`
   - Or use `npm run preview` for local testing

4. **Set production environment variables:**
   - Update `.env.production` with production Supabase URL
   - Configure Edge Function secrets in Supabase dashboard

## API Reference

### Optimize Code Endpoint

**Function:** `optimize-code`

**Method:** POST

**Request Body:**
```json
{
  "code": "def calculate_sum(numbers):\n    total = 0\n    for num in numbers:\n        total += num\n    return total"
}
```

**Response:**
```json
{
  "originalCode": "...",
  "optimizedCode": "...",
  "language": "python",
  "originalLines": 5,
  "optimizedLines": 2,
  "lineReductionPercent": 60,
  "optimizationTechniques": ["Dead Code Elimination", "Constant Folding"],
  "beforeMetrics": {
    "precision": 0.85,
    "recall": 0.82,
    "f1Score": 0.83,
    "executionComplexity": "O(n)",
    "memoryUsage": 7.5,
    "codeSmells": ["Long function detected"]
  },
  "afterMetrics": {
    "precision": 0.95,
    "recall": 0.94,
    "f1Score": 0.94,
    "executionComplexity": "O(n)",
    "memoryUsage": 3.5,
    "codeSmells": []
  },
  "steps": [
    {
      "stepNumber": 1,
      "stepName": "Language Detection",
      "description": "Detected python",
      "durationMs": 2
    }
    // ... more steps
  ],
  "optimizationId": "uuid"
}
```

## Performance

- **Average Optimization Time**: 100-500ms per code snippet
- **Supported Code Size**: Up to 100KB
- **Database Queries**: Optimized with indexes
- **Edge Function Runtime**: ~200-800ms including I/O

## Security

- ✅ No code is sent to external services
- ✅ All processing happens server-side in Edge Functions
- ✅ Database access controlled with Row-Level Security (RLS)
- ✅ Service role key never exposed to client
- ✅ Rate limiting recommended for production

## License

MIT License - See LICENSE file for details

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or suggestions:
1. Check the [Troubleshooting section](#troubleshooting)
2. Review [SETUP.md](SETUP.md)
3. Check [Edge Function logs](#debug-commands)
4. Open an issue on GitHub

   ```

## Database Schema

The application uses Supabase for storing optimization history:

- **optimizations**: Stores original and optimized code with metadata
- **metrics**: Stores before/after metrics for each optimization
- **optimization_steps**: Tracks each step in the optimization pipeline

## Edge Function

The optimization logic runs in a Supabase Edge Function (`optimize-code`) that:
1. Detects programming language
2. Tokenizes and builds AST
3. Applies heuristic filtering
4. Generates semantic embeddings
5. Classifies code smells
6. Applies optimization techniques
7. Calculates comprehensive metrics

## Architecture

```
┌─────────────┐
│   Browser   │
│   (React)   │
└──────┬──────┘
       │
       ├─ Code Input
       ├─ Language Detection
       └─ Send to Edge Function
              │
    ┌─────────▼──────────┐
    │  Edge Function     │
    │  (Deno Runtime)    │
    ├────────────────────┤
    │ • AST Analysis     │
    │ • Code Smells      │
    │ • Optimization     │
    │ • Metrics Calc     │
    └─────────┬──────────┘
              │
    ┌─────────▼──────────┐
    │   Supabase DB      │
    │  (PostgreSQL)      │
    └────────────────────┘
```

## Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase Edge Functions (Deno)
- **Database**: PostgreSQL (Supabase)
- **Icons**: Lucide React
- **Build Tool**: Vite

## Usage

1. **Input Code**: Paste your code in the left editor or click "Load Example Code"
2. **Optimize**: Click the "Optimize Code" button
3. **View Results**:
   - See optimized code in the right editor
   - Compare metrics (before vs after)
   - Review optimization steps
   - Explore AST & CFG visualizations

## Key Benefits

- **Eco-Efficient**: Reduces code size, CPU usage, and memory consumption
- **Fully Local**: No external API keys required
- **Transparent**: Full visibility into optimization process
- **Professional**: Comprehensive metrics and validation
- **Educational**: Learn optimization techniques through step-by-step breakdown

## License

MIT
