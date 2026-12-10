import { useNavigate } from 'react-router-dom';
import { Code2, Leaf, Zap } from 'lucide-react';

export function About() {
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
                        <button onClick={() => navigate('/resources')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Resources</button>
                        <button onClick={() => navigate('/impact')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Impact</button>
                        <button onClick={() => navigate('/about')} className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full transition-colors">About</button>
                    </div>
                </nav>

                <div className="max-w-4xl mx-auto">
                    <header className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">About EcoCoder</h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            We're on a mission to make software more sustainable and efficient through intelligent code optimization.
                        </p>
                    </header>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                                <Leaf className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainable Computing</h3>
                            <p className="text-gray-600">
                                Reducing the carbon footprint of software by optimizing algorithms for better energy efficiency and resource utilization.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                                <Zap className="w-6 h-6 text-amber-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Performance First</h3>
                            <p className="text-gray-600">
                                Leveraging advanced AST analysis to identify bottlenecks and suggest optimizations that speed up execution.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Technology</h2>
                        <div className="space-y-6 text-gray-600 leading-relaxed">
                            <p>
                                EcoCoder uses a combination of static analysis and AI-driven heuristics to understand your code's structure. By parsing the Abstract Syntax Tree (AST), we can identify patterns that lead to inefficiency, such as redundant computations, suboptimal loops, and memory leaks.
                            </p>
                            <p>
                                Our converter tool allows developers to seamlessly translate logic between languages while maintaining these optimization standards, ensuring that your code is efficient regardless of the platform.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;