import { useNavigate } from 'react-router-dom';
import { CodeMetrics } from '../types';
import { AlertCircle, Zap, Brain, Info } from 'lucide-react';

interface MetricsCardProps {
  title: string;
  metrics: CodeMetrics;
  type: 'before' | 'after';
}

function getEcoRating(score: number): { label: string; color: string; emoji: string } {
  if (score >= 90) {
    return { label: 'Very Green', color: 'text-emerald-700 bg-emerald-50 border-emerald-300', emoji: '🌿' };
  } else if (score >= 70) {
    return { label: 'Good', color: 'text-green-700 bg-green-50 border-green-300', emoji: '✨' };
  } else if (score >= 50) {
    return { label: 'Moderate', color: 'text-yellow-700 bg-yellow-50 border-yellow-300', emoji: '⚡' };
  } else {
    return { label: 'Needs Optimization', color: 'text-red-700 bg-red-50 border-red-300', emoji: '📈' };
  }
}

export function MetricsCard({ title, metrics, type }: MetricsCardProps) {
  const navigate = useNavigate();
  const ecoRating = getEcoRating(metrics.greenScore);
  
  return (
    <div className={`rounded-lg border-2 p-6 h-full flex flex-col ${
      type === 'before' ? 'border-orange-300 bg-orange-50' : 'border-green-300 bg-green-50'
    }`}>
      <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2">
            {type === 'before' ? (
            <AlertCircle className="w-5 h-5 text-orange-600" />
            ) : (
            <Zap className="w-5 h-5 text-green-600" />
            )}
            {title}
        </span>
        <button 
            onClick={() => navigate('/resources#methodology')}
            className="text-gray-400 hover:text-blue-500 transition-colors"
            title="View Methodology"
        >
            <Info className="w-4 h-4" />
        </button>
      </h3>

      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Model Confidence</span>
          <Brain className="w-4 h-4 text-gray-500" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="text-xs text-gray-600 mb-1">Precision</div>
            <div className="text-lg font-bold text-gray-900">
              {(metrics.precision * 100).toFixed(1)}%
            </div>
          </div>

          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="text-xs text-gray-600 mb-1">Recall</div>
            <div className="text-lg font-bold text-gray-900">
              {(metrics.recall * 100).toFixed(1)}%
            </div>
          </div>

          <div className="bg-white rounded p-3 border border-gray-200">
            <div className="text-xs text-gray-600 mb-1">F1 Score</div>
            <div className="text-lg font-bold text-gray-900">
              {(metrics.f1Score * 100).toFixed(1)}%
            </div>
          </div>

          <div className={`rounded p-3 border-2 ${ecoRating.color}`}>
            <div className="flex items-center gap-1 text-xs font-semibold mb-1">
              <span>{ecoRating.emoji}</span>
              <span>Green Score</span>
            </div>
            <div className="text-lg font-bold mb-1">
              {metrics.greenScore.toFixed(1)}/100
            </div>
            <div className="text-xs font-medium">
              {ecoRating.label}
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center bg-white rounded p-3 border border-gray-200">
            <span className="text-sm font-medium text-gray-700">Complexity</span>
            <span className="text-sm font-mono font-semibold text-gray-900">
              {metrics.executionComplexity}
            </span>
          </div>

          <div className="flex justify-between items-center bg-white rounded p-3 border border-gray-200">
            <span className="text-sm font-medium text-gray-700">Memory Usage</span>
            <span className="text-sm font-semibold text-gray-900">
              {metrics.memoryUsage.toFixed(1)} KB
            </span>
          </div>
        </div>

        {metrics.codeSmells.length > 0 && (
          <div className="mt-4">
            <div className="text-sm font-medium text-gray-700 mb-2">Code Smells Detected</div>
            <div className="space-y-1">
              {metrics.codeSmells.map((smell, index) => (
                <div key={index} className="text-xs bg-white rounded p-2 border border-gray-200 flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-700">{smell}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200/50">
        <button 
            onClick={() => navigate('/resources#methodology')}
            className="w-full py-2 px-4 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
        >
            <Info className="w-3 h-3" />
            Learn about our methodology
        </button>
      </div>
    </div>
  );
}
