import { useNavigate } from 'react-router-dom';
import { Code2, Zap, Leaf, ArrowRight } from 'lucide-react';

export function Landing() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex flex-col">
            <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                        <Code2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-gray-900">EcoCoder</span>
                </div>
                <button
                    onClick={() => navigate('/login')}
                    className="px-6 py-2.5 text-sm font-medium text-white bg-black rounded-full hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
                >
                    Log In
                </button>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-center px-4 text-center max-w-4xl mx-auto w-full">
                <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                    <Zap className="w-4 h-4" />
                    <span>Now with AI-driven AST analysis</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight leading-tight">
                    Code smarter,<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">not harder.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
                    Optimize your code's efficiency, reduce complexity, and maintain perfect readability with our advanced static analysis engine.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                    <button
                        onClick={() => navigate('/login')}
                        className="px-8 py-4 bg-black text-white rounded-full font-medium text-lg hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center gap-2"
                    >
                        Start Optimizing <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8 text-left w-full">
                    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-amber-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Lightning Fast</h3>
                        <p className="text-gray-600">Real-time optimization feedback as you type.</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <Leaf className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Eco Efficient</h3>
                        <p className="text-gray-600">Reduce computational resources and energy consumption.</p>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <Code2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">AST Analysis</h3>
                        <p className="text-gray-600">Deep semantic understanding of your code structure.</p>
                    </div>
                </div>
            </main>
            
            <footer className="p-6 text-center text-gray-500 text-sm">
                © 2024 EcoCoder. All rights reserved.
            </footer>
        </div>
    );
}