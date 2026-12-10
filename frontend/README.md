# EcoCoder Frontend

React/TypeScript web application for the EcoCoder code optimization platform.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📋 Features

- **Code Input** - Paste or load code snippets
- **Language Support** - Python, JavaScript, Java, PHP, C++, C#, Go, Rust
- **Real-time Optimization** - Instant code analysis and optimization
- **Green Score** - Eco-efficiency rating (0-100) with detailed breakdown:
  - 🌿 **90-100**: Very Green
  - ✨ **70-89**: Good  
  - ⚡ **50-69**: Moderate
  - 📈 **<50**: Needs Optimization
- **Metrics Display** - Precision, Recall, F1-Score, Complexity, Memory Usage
- **Code Smells Detection** - Identifies problematic patterns
- **Before/After Comparison** - Side-by-side code comparison
- **Optimization Steps** - Transparent pipeline visualization
- **Code Conversion** - Convert between languages (Python ↔ Java, Python ↔ C++, etc.)

## 🏗️ Project Structure

```
src/
├── components/              # Reusable React components
│   ├── CodeEditor.tsx      # Code input/output with syntax highlighting
│   ├── MetricsCard.tsx     # Metrics display with eco-rating
│   ├── OptimizationSteps.tsx   # Pipeline steps visualization
│   ├── ComparisonView.tsx  # Before/after code comparison
│
├── pages/                  # Full page components
│   ├── Home.tsx           # Main optimization interface
│   ├── Convert.tsx        # Code language conversion
│   ├── Impact.tsx         # Environmental impact statistics
│   ├── About.tsx          # About page
│   ├── Resources.tsx      # Learning resources
│   ├── Landing.tsx        # Landing page
│   ├── Auth.tsx           # Authentication & login
│
├── lib/                   # Utilities & libraries
│   ├── localOptimizer.ts  # Core optimization engine (runs in browser)
│   ├── supabase.ts        # Supabase client configuration
│
├── types/                 # TypeScript definitions
│   └── index.ts          # Shared types:
│                         # - CodeMetrics
│                         # - OptimizationResult
│                         # - OptimizationStep
│
├── App.tsx                # Main app router
├── AppDebug.tsx           # Debug component
├── main.tsx               # Entry point
├── index.css              # Global styles
└── vite-env.d.ts          # Vite type definitions
```

## 🛠️ Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start Vite development server on http://localhost:5173 |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint and check code quality |
| `npm run type-check` | Check TypeScript types |

## 🔧 Configuration Files

- **vite.config.ts** - Vite bundler configuration
- **tsconfig.json** - TypeScript compiler options
- **tsconfig.app.json** - App-specific TypeScript settings
- **tsconfig.node.json** - Node.js TypeScript settings
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - CSS post-processing
- **eslint.config.js** - Code linting rules
- **index.html** - HTML template

## 📦 Dependencies

### Core
- **react** (^18.x) - UI library
- **react-dom** (^18.x) - React DOM rendering
- **react-router-dom** (^6.x) - Client-side routing
- **typescript** (^5.x) - Type safety

### UI & Styling
- **tailwindcss** (^3.x) - Utility-first CSS
- **postcss** (^8.x) - CSS transformations
- **lucide-react** - Icon library
- **@unocss/reset** - CSS reset

### Code Highlighting
- **highlight.js** or **prism-react-renderer** - Syntax highlighting

### Backend Integration
- **@supabase/supabase-js** - Supabase client library

### Development
- **@vitejs/plugin-react** - React plugin for Vite
- **eslint** - Code linting
- **prettier** - Code formatting

## 🌐 Environment Variables

Create a `.env.local` file in the frontend directory:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

These variables are used to connect to Supabase backend:
- If configured, the app will try to use the Edge Function
- Falls back to local optimizer if Edge Function is unavailable

## 🎨 Styling

The frontend uses **Tailwind CSS** with a modern, responsive design:
- Dark mode support (optional)
- Mobile-first responsive layout
- Custom color scheme (orange for "before", green for "after")
- Smooth transitions and hover effects

## 🔐 Authentication

User authentication is handled via **Supabase Auth**:
- Sign up with email
- Password reset
- Session management
- Protected routes

## 📊 Green Score Algorithm

The Green Score (0-100) is calculated using the formula:

```
Green Score = 100 - (W₁×T + W₂×M + W₃×C + W₄×E)

Where:
- T = Normalized execution time (based on complexity)
- M = Normalized memory usage
- C = CPU usage factor (code smells + loops)
- E = Estimated energy consumption
- W₁ = 0.30 (execution time weight)
- W₂ = 0.35 (memory weight - highest priority)
- W₃ = 0.20 (CPU weight)
- W₄ = 0.15 (energy weight)
```

**Complexity to Time Conversion:**
- O(1): 0.1 (10% penalty)
- O(n): 0.4 (40% penalty)
- O(n²): 0.7 (70% penalty)
- O(n³): 0.95 (95% penalty)

## 🚀 Optimization Process

1. **Language Detection** - Identifies programming language
2. **Code Smell Analysis** - Detects problematic patterns
3. **Metrics Calculation** - Computes before metrics
4. **AST Construction** - Builds abstract syntax tree
5. **Semantic Analysis** - Deep code understanding
6. **Code Optimization** - Applies transformation techniques
7. **Metrics Recalculation** - Computes after metrics
8. **Comparison** - Shows before/after comparison

### Optimization Techniques

**Python:**
- List comprehension conversion
- Built-in function utilization (sum, map, filter)
- Pythonic idiom conversion
- Iterator pattern optimization
- F-string conversion
- Conditional expression conversion
- Statement consolidation
- Duplicate function elimination

**JavaScript:**
- Array method conversion (map, filter, reduce)
- Modern variable declarations (var → const)
- Arrow function conversion
- Optional chaining
- Template literal conversion
- Strict equality checks
- Ternary operator conversion
- Statement consolidation
- Duplicate function elimination

**Universal:**
- Dead code elimination
- Common subexpression elimination
- Constant folding
- Variable consolidation
- Whitespace normalization
- Comment cleanup
- Parentheses simplification

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Development Tips

### Debug Mode
Enable debug metrics in code:
```typescript
const result = await optimizeCodeLocally(code);
console.log('Optimization Result:', result);
```

### Local vs Edge Function
Looking at `src/pages/Home.tsx`:
- If `VITE_SUPABASE_URL` is configured, tries Edge Function first
- Falls back to `optimizeCodeLocally()` if Edge Function fails
- Local optimizer provides same functionality without network

### Hot Module Reload (HMR)
Vite provides instant HMR during development:
```bash
npm run dev
```
Changes to `.tsx` files will auto-reload the browser.

## 🏗️ Building for Production

```bash
npm run build
```

This creates an optimized `dist/` directory ready for:
- **Vercel** - `vercel deploy`
- **Netlify** - `netlify deploy`
- **AWS S3 + CloudFront**
- **GitHub Pages**
- **Docker container**

## 📚 Related Documentation

- [Backend Setup](/backend/README.md)
- [Project Structure](../PROJECT_STRUCTURE.md)
- [Deployment Guide](../DEPLOYMENT_CHECKLIST.md)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and test: `npm run dev`
3. Lint and format: `npm run lint`
4. Commit with clear messages
5. Push and create a pull request

## 📄 License

MIT

