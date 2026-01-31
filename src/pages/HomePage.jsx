import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <div className="z-10 text-center max-w-4xl mx-auto space-y-8">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                    Master React Hooks
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mt-2">
                        Ace Your Interview
                    </span>
                </h1>

                <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                    Deep dive into the core concepts of React's most powerful features.
                    Understand <code className="text-cyan-400 font-mono">useState</code>, <code className="text-green-400 font-mono">useEffect</code>, <code className="text-purple-400 font-mono">useContext</code>, and <code className="text-yellow-400 font-mono">useRef</code> with interactive examples and interview-ready explanations.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    <Link to="/usestate" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300">
                        Start Learning
                    </Link>
                    <Link to="/differences" className="px-8 py-4 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 font-bold text-lg shadow-lg hover:bg-slate-700 hover:scale-105 transition-all duration-300">
                        Compare Hooks
                    </Link>
                </div>


                <div className="mt-16 text-center max-w-3xl mx-auto">
                    <div className="p-8 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl">
                        <h3 className="text-2xl font-semibold text-cyan-300 mb-4">What You Will Master</h3>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            This platform provides a comprehensive breakdown of the most essential React Hooks.
                            From basic state management to complex side-effect handling, you will explore in-depth explanations,
                            common interview pitfalls, and advanced patterns that distinguish senior developers.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
