import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Code2, Play, Sparkles, LogOut } from 'lucide-react';
import { OptimizationResult, OptimizationStatus } from '../types';
import { CodeEditor } from '../components/CodeEditor';
import { MetricsCard } from '../components/MetricsCard';
import { OptimizationSteps } from '../components/OptimizationSteps';
import { ComparisonView } from '../components/ComparisonView';
import { supabase } from '../lib/supabase';
import { optimizeCodeLocally, formatLanguageName } from '../lib/localOptimizer';

const EXAMPLE_CODES = {
  python: `def calculate_sum(numbers):
    total = 0
    for i in range(len(numbers)):
        total = total + numbers[i]
    return total

def calculate_average(numbers):
    total = 0
    for i in range(len(numbers)):
        total = total + numbers[i]
    average = total / len(numbers)
    return average

result = calculate_sum([1, 2, 3, 4, 5])
avg = calculate_average([1, 2, 3, 4, 5])`,
  java: `public class Calculator {
    public static int calculateSum(int[] numbers) {
        int total = 0;
        for (int i = 0; i < numbers.length; i++) {
            total = total + numbers[i];
        }
        return total;
    }

    public static double calculateAverage(int[] numbers) {
        int total = 0;
        for (int i = 0; i < numbers.length; i++) {
            total = total + numbers[i];
        }
        double average = (double) total / numbers.length;
        return average;
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4, 5};
        int sum = calculateSum(numbers);
        double avg = calculateAverage(numbers);
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + avg);
    }
}`,
  javascript: `function calculateSum(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }
    return total;
}

function calculateAverage(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }
    const average = total / numbers.length;
    return average;
}

const numbers = [1, 2, 3, 4, 5];
const sum = calculateSum(numbers);
const avg = calculateAverage(numbers);
console.log("Sum:", sum);
console.log("Average:", avg);`,
  cpp: `#include <iostream>
#include <vector>

int calculateSum(const std::vector<int>& numbers) {
    int total = 0;
    for (size_t i = 0; i < numbers.size(); i++) {
        total = total + numbers[i];
    }
    return total;
}

double calculateAverage(const std::vector<int>& numbers) {
    int total = 0;
    for (size_t i = 0; i < numbers.size(); i++) {
        total = total + numbers[i];
    }
    double average = static_cast<double>(total) / numbers.size();
    return average;
}

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5};
    int sum = calculateSum(numbers);
    double avg = calculateAverage(numbers);
    std::cout << "Sum: " << sum << std::endl;
    std::cout << "Average: " << avg << std::endl;
    return 0;
}`,
  c: `#include <stdio.h>

int calculateSum(int numbers[], int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total = total + numbers[i];
    }
    return total;
}

double calculateAverage(int numbers[], int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total = total + numbers[i];
    }
    double average = (double) total / size;
    return average;
}

int main() {
    int numbers[] = {1, 2, 3, 4, 5};
    int size = sizeof(numbers) / sizeof(numbers[0]);
    int sum = calculateSum(numbers, size);
    double avg = calculateAverage(numbers, size);
    printf("Sum: %d\\n", sum);
    printf("Average: %.2f\\n", avg);
    return 0;
}`
};

export function Home() {
    const navigate = useNavigate();
    const location = useLocation();
    const [inputCode, setInputCode] = useState('');
    const [selectedLanguage, setSelectedLanguage] = useState<keyof typeof EXAMPLE_CODES>('python');
    const [status, setStatus] = useState<OptimizationStatus>('idle');
    const [result, setResult] = useState<OptimizationResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Restore result if returning from heatmap page
    useEffect(() => {
      const incomingResult = (location.state as { result?: OptimizationResult })?.result;
      if (incomingResult) {
        setResult(incomingResult);
        setStatus('completed');
        setInputCode(incomingResult.originalCode);
      }
    }, [location]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    const handleOptimize = async () => {
        if (!inputCode.trim()) {
            setError('Please enter some code to optimize');
            return;
        }

        setStatus('processing');
        setError(null);
        setResult(null);

        try {
            const finalResult = await optimizeCodeLocally(inputCode);

            // ── Debug: log what came back from the optimizer ──────────────────
            console.log('[EcoCoder] aiAssisted:', finalResult.aiAssisted);
            console.log('[EcoCoder] techniques:', finalResult.optimizationTechniques);
            console.log('[EcoCoder] optimizedCode (raw):', JSON.stringify(finalResult.optimizedCode.slice(0, 200)));
            console.log('[EcoCoder] same as input?', finalResult.optimizedCode === inputCode);
            // ─────────────────────────────────────────────────────────────────

            // Safety net: if the optimizer returned the exact same string as
            // the input (e.g. Groq request failed and fell back to local
            // whitespace normalization, or code was unchanged), show a clear
            // message instead of silently displaying the unchanged code.
            if (finalResult.optimizedCode.trim() === inputCode.trim()) {
                const aiFailureStep = finalResult.steps.find(
                    (s) => s.stepName === 'AI Optimization' && s.description.startsWith('AI unavailable')
                );
                setError(
                    aiFailureStep
                        ? `⚠ ${aiFailureStep.description}. Check the browser console for details.`
                        : '⚠ The optimizer returned the same code as the input. ' +
                          'This usually means the Groq API key is missing, the Groq call failed, or the code is already optimal. ' +
                          'Check the browser console for details.'
                );
                setStatus('error');
                return;
            }

            setResult(finalResult);
            setStatus('completed');
        } catch (err) {
            if (err instanceof Error) {
                setError('Optimization error: ' + err.message);
            } else {
                setError('An unexpected error occurred during optimization');
            }
            setStatus('error');
        }
    };

    const loadExample = () => {
        setInputCode(EXAMPLE_CODES[selectedLanguage]);
        setResult(null);
        setStatus('idle');
        setError(null);
    };

    const handleClear = () => {
        setInputCode('');
        setResult(null);
        setStatus('idle');
        setError(null);
    };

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
                    <div className="hidden md:flex items-center gap-8">
                        <button onClick={() => navigate('/app')} className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full transition-colors">Optimization</button>
                        <button onClick={() => navigate('/convert')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Convert</button>
                        <button onClick={() => navigate('/resources')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Resources</button>
                        <button onClick={() => navigate('/impact')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Impact</button>
                        <button onClick={() => navigate('/about')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">About</button>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-all"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </nav>

                <header className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-3">
                        <h1 className="text-4xl font-bold text-gray-900">
                            Eco-Efficient Code Optimizer
                        </h1>
                    </div>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        AI-powered code optimization with AST analysis, semantic embeddings, and comprehensive metrics.
                        Reduce lines, improve efficiency, and preserve functionality.
                    </p>
                </header>

                {status === 'idle' && (
                    <div className="mb-6">
                        <div className="bg-white rounded-lg border-2 border-blue-200 p-6">
                            <div className="flex items-start gap-3 mb-4">
                                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h2 className="font-semibold text-gray-900 mb-2">How It Works</h2>
                                    <ul className="text-sm text-gray-700 space-y-1">
                                        <li>• Support for Python, Java, JavaScript, C++, and C code optimization</li>
                                        <li>• AI-driven refactoring: loops, dead code, idioms, and more</li>
                                        <li>• Removes unused variables and unreachable statements</li>
                                        <li>• Converts inefficient patterns to modern built-in functions</li>
                                        <li>• Comprehensive metrics: green score, complexity, memory usage</li>
                                        <li>• Step-by-step transparency with before/after comparison</li>
                                    </ul>
                                </div>
                            </div>
                            <button
                                onClick={loadExample}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Load Example Code →
                            </button>
                            <div className="flex items-center gap-2 mt-2">
                                <label className="text-xs text-gray-600">Example Language:</label>
                                <select
                                    value={selectedLanguage}
                                    onChange={(e) => setSelectedLanguage(e.target.value as keyof typeof EXAMPLE_CODES)}
                                    className="text-xs px-2 py-1 rounded border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="python">Python</option>
                                    <option value="java">Java</option>
                                    <option value="javascript">JavaScript</option>
                                    <option value="cpp">C++</option>
                                    <option value="c">C</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div className="h-96">
                        <CodeEditor
                            code={inputCode}
                            onChange={setInputCode}
                            onClear={handleClear}
                            label="Input Code"
                            language={result?.language ? formatLanguageName(result.language) : undefined}
                        />
                    </div>

                    {result && (
                        <div className="h-96">
                            <CodeEditor
                                code={result.optimizedCode}
                                readOnly
                                label="Optimized Code"
                                language={formatLanguageName(result.language)}
                                lineCount={result.optimizedLines}
                            />
                        </div>
                    )}
                </div>

                <div className="flex justify-center mb-6">
                    <button
                        onClick={handleOptimize}
                        disabled={status === 'processing' || !inputCode.trim()}
                        className={`flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-white text-lg transition-all ${
                            status === 'processing' || !inputCode.trim()
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
                        }`}
                    >
                        <Play className="w-5 h-5" />
                        {status === 'processing' ? 'Optimizing...' : 'Optimize Code'}
                    </button>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700 whitespace-pre-wrap">
                        {error}
                    </div>
                )}

                {status === 'processing' && (
                    <div className="mb-6">
                        <div className="bg-white rounded-lg border-2 border-blue-200 p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                <span className="font-semibold text-gray-900">Processing your code...</span>
                            </div>
                            <div className="text-sm text-gray-600">
                                Running AI optimization via Groq...
                            </div>
                        </div>
                    </div>
                )}

                {result && status === 'completed' && (
                    <div className="space-y-6">
                        <ComparisonView result={result} />

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <MetricsCard
                                title="Before Optimization"
                                metrics={result.beforeMetrics}
                                type="before"
                            />
                            <MetricsCard
                                title="After Optimization"
                                metrics={result.afterMetrics}
                                type="after"
                            />
                        </div>

                        <OptimizationSteps steps={result.steps} />
                    </div>
                )}
            </div>

            <footer className="mt-16 pb-8 text-center text-sm text-gray-600">
                <p>Powered by Groq • Fast, free, and fully transparent optimization</p>
            </footer>
        </div>
    );
}