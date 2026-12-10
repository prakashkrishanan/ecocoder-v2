import { useLocation, useNavigate } from 'react-router-dom';
import { Code2, ArrowLeft, LogOut } from 'lucide-react';
import { OptimizationResult } from '../types';
import { DiffHeatmap } from '../components/DiffHeatmap';
import { supabase } from '../lib/supabase';

export function Heatmap() {
  const navigate = useNavigate();
  const location = useLocation();
  const result = (location.state as { result: OptimizationResult })?.result;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">No Optimization Result Found</h1>
            <p className="text-gray-600 mb-6">Please run an optimization first to view the heatmap.</p>
            <button
              onClick={() => navigate('/app')}
              className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Optimizer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <nav className="flex flex-wrap justify-between items-center mb-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EcoCoder</span>
          </div>
          <button
            onClick={() => navigate('/app', { state: { result } })}
            className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Results
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </nav>

        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Code Change Analysis
          </h1>
          <p className="text-gray-600">
            Detailed line-by-line comparison of optimizations applied
          </p>
        </header>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <div className="text-sm text-gray-600 mb-1">Original Lines</div>
              <div className="text-2xl font-bold text-gray-900">{result.originalLines}</div>
            </div>
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <div className="text-sm text-gray-600 mb-1">Optimized Lines</div>
              <div className="text-2xl font-bold text-gray-900">{result.optimizedLines}</div>
            </div>
            <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
              <div className="text-sm text-gray-600 mb-1">Reduction</div>
              <div className="text-2xl font-bold text-gray-900">{result.lineReductionPercent.toFixed(1)}%</div>
            </div>
            <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
              <div className="text-sm text-gray-600 mb-1">Language</div>
              <div className="text-2xl font-bold text-gray-900 capitalize">{result.language}</div>
            </div>
          </div>

          <DiffHeatmap beforeCode={result.originalCode} afterCode={result.optimizedCode} />
        </div>

        <div className="text-center py-8">
          <button
            onClick={() => navigate('/app', { state: { result } })}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Optimization Results
          </button>
        </div>
      </div>

      <footer className="mt-16 pb-8 text-center text-sm text-gray-600">
        <p>Powered by Groq • Fast, free, and fully transparent optimization</p>
      </footer>
    </div>
  );
}
