import { useNavigate } from 'react-router-dom';
import { OptimizationResult } from '../types';
import { ArrowRight, TrendingDown, TrendingUp, Zap, FileCode, Leaf, Shield, CheckCircle, AlertTriangle, TestTube, Activity } from 'lucide-react';

interface ComparisonViewProps {
  result: OptimizationResult;
}

export function ComparisonView({ result }: ComparisonViewProps) {
  const navigate = useNavigate();
  const memorySavedPercent = result.beforeMetrics.memoryUsage > 0
    ? ((result.beforeMetrics.memoryUsage - result.afterMetrics.memoryUsage) / result.beforeMetrics.memoryUsage) * 100
    : 0;

  const beforeScore = result.beforeMetrics.greenScore || 0;
  const afterScore = result.afterMetrics.greenScore || 0;
  const scoreImprovement = afterScore - beforeScore;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200 p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Zap className="w-5 h-5 text-blue-600" />
        Optimization Summary
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-4 h-4 text-green-600" />
            <span className="text-xs font-medium text-gray-600">Green Score</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {beforeScore.toFixed(1)}
            </span>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <span className="text-2xl font-bold text-green-600">
              {afterScore.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-600">
              +{scoreImprovement.toFixed(1)} points
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <FileCode className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-600">Line Reduction</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {result.originalLines}
            </span>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <span className="text-2xl font-bold text-green-600">
              {result.optimizedLines}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingDown className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-600">
              {result.lineReductionPercent.toFixed(1)}% reduction
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-600">Complexity</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900">
              {result.beforeMetrics.executionComplexity}
            </span>
            {result.beforeMetrics.executionComplexity !== result.afterMetrics.executionComplexity && (
              <>
                <ArrowRight className="w-5 h-5 text-gray-400" />
                <span className="text-2xl font-bold font-mono text-green-600">
                  {result.afterMetrics.executionComplexity}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-600">Memory Usage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {result.beforeMetrics.memoryUsage.toFixed(0)}
            </span>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <span className="text-2xl font-bold text-green-600">
              {result.afterMetrics.memoryUsage.toFixed(0)}
            </span>
            <span className="text-sm text-gray-600">KB</span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingDown className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-600">
              {memorySavedPercent.toFixed(1)}% saved
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="text-xs font-medium text-gray-600 mb-3">Applied Optimization Techniques</div>
        <div className="flex flex-wrap gap-2">
          {result.optimizationTechniques.map((technique, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full border border-blue-200"
            >
              {technique}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/heatmap', { state: { result } })}
        className="flex items-center gap-2 px-4 py-2 mt-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
      >
        <Activity className="w-4 h-4" />
        View Code Change Heatmap
      </button>

      {/* Functionality Verification */}
      {result.verification && (
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-gray-600" />
            <span className="text-xs font-medium text-gray-600">Functionality Verification</span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            {result.verification.isEquivalent ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600" />
            )}
            <div>
              <div className={`text-sm font-semibold ${
                result.verification.isEquivalent ? 'text-green-700' : 'text-red-700'
              }`}>
                {result.verification.isEquivalent ? '✓ Functionality Preserved' : '⚠ Functionality Concerns'}
              </div>
              <div className="text-xs text-gray-600">
                Confidence: {Math.round(result.verification.confidence * 100)}%
              </div>
            </div>
          </div>

          {result.verification.issues.length > 0 && (
            <div className="mb-3">
              <div className="text-xs font-medium text-gray-600 mb-2">Issues Found:</div>
              <ul className="text-xs text-gray-700 space-y-1">
                {result.verification.issues.map((issue, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.verification.testCases && result.verification.testCases.length > 0 && (
            <div>
              <div className="text-xs font-medium text-gray-600 mb-2">Suggested Test Cases:</div>
              <div className="text-xs text-gray-700 space-y-1">
                {result.verification.testCases.map((testCase, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <TestTube className="w-3 h-3 text-blue-500" />
                    <span>{testCase}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Execution Test Results */}
      {result.executionTest && (
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <TestTube className="w-4 h-4 text-gray-600" />
            <span className="text-xs font-medium text-gray-600">Execution Test</span>
          </div>

          <div className="flex items-center gap-3">
            {result.executionTest.success ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600" />
            )}
            <div>
              <div className={`text-sm font-semibold ${
                result.executionTest.success ? 'text-green-700' : 'text-red-700'
              }`}>
                {result.executionTest.success ? '✓ Code Executes Successfully' : '⚠ Execution Failed'}
              </div>
              {result.executionTest.output && (
                <div className="text-xs text-gray-600 mt-1 p-2 bg-gray-50 rounded font-mono">
                  Output: {result.executionTest.output}
                </div>
              )}
              {result.executionTest.error && (
                <div className="text-xs text-red-600 mt-1 p-2 bg-red-50 rounded font-mono">
                  Error: {result.executionTest.error}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
