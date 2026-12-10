import { useNavigate } from 'react-router-dom';
import { Code2, FileText, Settings, Leaf, Zap, BarChart3 } from 'lucide-react';

export function Resources() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <nav className="flex flex-wrap justify-between items-center mb-12 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/app')}>
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">EcoCoder</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <button onClick={() => navigate('/app')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Optimization</button>
                        <button onClick={() => navigate('/convert')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Convert</button>
                        <button onClick={() => navigate('/resources')} className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full transition-colors">Resources</button>
                        <button onClick={() => navigate('/impact')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Impact</button>
                        <button onClick={() => navigate('/about')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">About</button>
                    </div>
                </nav>

                <div className="max-w-5xl mx-auto">
                    <header className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">Developer Resources</h1>
                        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                            Explore the methodologies, techniques, and principles that power EcoCoder and sustainable software engineering.
                        </p>
                    </header>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                    <Settings className="w-6 h-6 text-blue-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">How EcoCoder Works</h3>
                            </div>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    EcoCoder employs a sophisticated pipeline to analyze and optimize code without altering its functionality:
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>AST Analysis:</strong> We parse code into an Abstract Syntax Tree to understand structure and logic flow safely.</li>
                                    <li><strong>Heuristic Filtering:</strong> Identifying common anti-patterns and inefficiencies using rule-based logic.</li>
                                    <li><strong>Semantic Embeddings:</strong> Leveraging AI to understand code intent and suggest context-aware refactoring.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                    <Leaf className="w-6 h-6 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Green Software Principles</h3>
                            </div>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    Sustainable software engineering is at the core of our mission:
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Energy Efficiency:</strong> Minimizing the energy consumed by code execution.</li>
                                    <li><strong>Hardware Efficiency:</strong> Optimizing for older hardware to reduce e-waste and extend device lifecycles.</li>
                                    <li><strong>Carbon Awareness:</strong> Designing systems that can adapt to the carbon intensity of the energy grid.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 md:col-span-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                    <FileText className="w-6 h-6 text-purple-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Data-Driven Analysis</h3>
                            </div>
                            <div className="space-y-4 text-gray-600">
                                <p>
                                    Our optimization engine is trained and validated against massive industry-standard datasets to ensure universal applicability and correctness:
                                </p>
                                <div className="grid md:grid-cols-2 gap-6 mt-4">
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                        <h4 className="font-bold text-gray-900 mb-2">IBM CodeNet Dataset</h4>
                                        <p className="text-sm">
                                            Leveraging over 14 million code samples across 50+ programming languages to identify common efficiency patterns and universal optimization opportunities.
                                        </p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                        <h4 className="font-bold text-gray-900 mb-2">Empirical Code Smell Dataset</h4>
                                        <p className="text-sm">
                                            Utilizing a curated database of verified code smells and anti-patterns to detect maintainability issues and performance bottlenecks with high precision.
                                        </p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 md:col-span-2">
                                        <h4 className="font-bold text-gray-900 mb-2">Microsoft CodeBERT Technology</h4>
                                        <p className="text-sm">
                                            Powered by a bimodal pre-trained model for programming languages (NL-PL), enabling deep semantic understanding of code intent beyond simple syntax analysis.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                                <Code2 className="w-6 h-6 text-indigo-600" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900">Universal Code Intelligence</h2>
                        </div>

                        <div className="mb-8 text-center max-w-2xl mx-auto">
                            <p className="text-gray-600">
                                EcoCoder's engine is built to understand <strong>software principles</strong> rather than just specific syntax.
                                By analyzing fundamental control flow and data structures, we optimize code from <strong>any</strong> language or paradigm.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                        <span className="font-bold text-blue-600">Py</span>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">Python</h4>
                                        <p className="text-gray-600 text-sm mt-1">
                                            Semantic analysis for Python 3.x, including type hints, async/await patterns, and list comprehensions optimization.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                                        <span className="font-bold text-yellow-600">JS</span>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">JavaScript / TypeScript</h4>
                                        <p className="text-gray-600 text-sm mt-1">
                                            Support for modern ES6+ syntax, React patterns, and TypeScript type safety preservation during optimization.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                                        <span className="font-bold text-red-600">Ja</span>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">Java</h4>
                                        <p className="text-gray-600 text-sm mt-1">
                                            Optimization for Java 8 through 21, creating efficient stream operations and reducing boilerplate code.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                                        <span className="font-bold text-purple-600">Ph</span>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">PHP</h4>
                                        <p className="text-gray-600 text-sm mt-1">
                                            Modern PHP 8.x optimization, improving array manipulations and database query patterns for better performance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                                <Zap className="w-6 h-6 text-amber-600" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900">Optimization Techniques</h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 mb-2">Loop Optimization</h4>
                                <p className="text-gray-600 mb-4">
                                    Techniques such as loop unrolling, invariant code motion, and minimizing operations inside loops to reduce CPU cycles.
                                </p>

                                <h4 className="text-lg font-bold text-gray-900 mb-2">Dead Code Elimination</h4>
                                <p className="text-gray-600 mb-4">
                                    Identifying and removing code that is unreachable or variables that are declared but never used, reducing bundle size.
                                </p>
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 mb-2">Constant Folding</h4>
                                <p className="text-gray-600 mb-4">
                                    Evaluating constant expressions at compile-time (e.g., <code>2 + 2</code> becomes <code>4</code>) to save runtime resources.
                                </p>

                                <h4 className="text-lg font-bold text-gray-900 mb-2">Algorithmic Efficiency</h4>
                                <p className="text-gray-600 mb-4">
                                    Replacing O(n²) algorithms with O(n log n) or O(n) alternatives, and selecting appropriate data structures (e.g., HashMaps vs Arrays).
                                </p>
                            </div>
                        </div>
                    </div>


                    <div id="methodology" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-indigo-100 mb-16">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                                <BarChart3 className="w-6 h-6 text-indigo-600" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900">Metrics Methodology</h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 text-gray-600">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Green Score Calculation</h3>
                                <p className="mb-4">
                                    The Green Score (0-100) is a multi-dimensional metric that evaluates code efficiency across four key factors:
                                </p>
                                <div className="bg-indigo-50 p-6 rounded-2xl mb-6 font-mono text-sm border border-indigo-100 italic">
                                    Score = 100 - (0.30×Time + 0.35×Memory + 0.20×CPU + 0.15×Energy)
                                </div>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex gap-2"><strong>Time (30%):</strong> Normalized based on Big-O complexity (O(1) to O(n³)).</li>
                                    <li className="flex gap-2"><strong>Memory (35%):</strong> Derived from instruction volume and data structure overhead.</li>
                                    <li className="flex gap-2"><strong>CPU (20%):</strong> Based on code smell density and loop complexity.</li>
                                    <li className="flex gap-2"><strong>Energy (15%):</strong> An integrated load factor.</li>
                                </ul>
                                <h4 className="font-bold text-gray-900 mt-6 mb-2 text-sm">Memory Usage Calculation</h4>
                                <div className="bg-indigo-50 p-4 rounded-xl font-mono text-xs border border-indigo-100 italic mb-2">
                                    Memory (KB) = Line Count &times; 1.5 &times; OptFactor
                                </div>
                                <p className="text-xs text-gray-500">OptFactor: 0.7 (Optimized) | 1.0 (Original)</p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Precision & Recall</h3>
                                <p className="mb-4">
                                    We use statistical modeling to evaluate our optimization engine's performance:
                                </p>
                                <ul className="space-y-4">
                                    <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-gray-900 text-sm">Precision (Accuracy)</h4>
                                        <div className="font-mono text-[10px] text-blue-600 my-1">Precision = TP / (TP + FP)</div>
                                        <p className="text-xs mt-1">TP=Correct optimizations, FP=False positives. Baseline: 85-95%.</p>
                                    </li>
                                    <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-gray-900 text-sm">Recall (Coverage)</h4>
                                        <div className="font-mono text-[10px] text-blue-600 my-1">Recall = TP / (TP + FN)</div>
                                        <p className="text-xs mt-1">FN=Missed inefficiencies. Baseline: 82-94%.</p>
                                    </li>
                                    <li className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-gray-900 text-sm">F1 Score</h4>
                                        <div className="font-mono text-[10px] text-blue-600 my-1">F1 = 2 &times; (P &times; R) / (P + R)</div>
                                        <p className="text-xs mt-1 italic">Providing a balanced harmonic mean of Precision and Recall.</p>
                                    </li>
                                </ul>
                                <h4 className="font-bold text-gray-900 mt-6 mb-2 text-sm">Complexity Analysis (Big-O)</h4>
                                <p className="text-xs text-gray-500 mb-2">Static analysis of control flow and nesting depth:</p>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-mono p-2 bg-gray-50 rounded border border-gray-100">
                                        <span>Nested Loops &ge; 2</span><span className="text-red-600">O(n&sup3;)</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-mono p-2 bg-gray-50 rounded border border-gray-100">
                                        <span>Nested Loop = 1</span><span className="text-orange-600">O(n&sup2;)</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-mono p-2 bg-gray-50 rounded border border-gray-100">
                                        <span>Single Loop</span><span className="text-blue-600">O(n)</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-mono p-2 bg-gray-50 rounded border border-gray-100">
                                        <span>Sequential Only</span><span className="text-emerald-600">O(1)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Further Reading</h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a href="https://greensoftware.foundation/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Green Software Foundation
                            </a>
                            <a href="https://refactoring.guru/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Refactoring Guru
                            </a>
                            <a href="https://web.dev/performance-scoring/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Web Performance
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Resources;