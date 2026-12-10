import { useNavigate } from 'react-router-dom';
import { Code2, Leaf, Zap, Globe, BarChart3 } from 'lucide-react';

export function Impact() {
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
                        <button onClick={() => navigate('/impact')} className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full transition-colors">Impact</button>
                        <button onClick={() => navigate('/about')} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">About</button>
                    </div>
                </nav>

                <div className="max-w-5xl mx-auto">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6">
                            <Globe className="w-8 h-8 text-green-600" />
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">Environmental Impact</h1>
                        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                            Every line of code consumes energy. By optimizing efficiently, we reduce the digital carbon footprint of software worldwide.
                        </p>
                    </header>

                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">30%</h3>
                            <p className="text-gray-600 font-medium">Avg. Energy Reduction</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Leaf className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">12g</h3>
                            <p className="text-gray-600 font-medium">CO2 Saved per Function</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <BarChart3 className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">2x</h3>
                            <p className="text-gray-600 font-medium">Performance Boost</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Why It Matters</h2>
                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="hidden md:block w-1 h-32 bg-gradient-to-b from-blue-500 to-transparent rounded-full opacity-20"></div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">Carbon Footprint Reduction</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        Data centers currently account for about 1% of global electricity demand. Optimized code requires fewer CPU cycles and less memory, directly translating to reduced electricity consumption and lower carbon emissions.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="hidden md:block w-1 h-32 bg-gradient-to-b from-green-500 to-transparent rounded-full opacity-20"></div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">Hardware Efficiency</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        Efficient software runs better on older hardware, extending device lifespans and reducing electronic waste. When applications are bloated, users are forced to upgrade devices more frequently, contributing to the global e-waste crisis.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="hidden md:block w-1 h-32 bg-gradient-to-b from-amber-500 to-transparent rounded-full opacity-20"></div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainable Coding Practices</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        EcoCoder promotes "Green Software Engineering" principles. By identifying redundant loops, memory leaks, and inefficient algorithms, we help developers build systems that are sustainable by design.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Impact;
