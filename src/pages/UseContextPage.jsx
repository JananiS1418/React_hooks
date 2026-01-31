import React, { useState, createContext, useContext, useMemo } from 'react';

// Create Concept Context
const ThemeContext = createContext();

const UseContextPage = () => {
    const [theme, setTheme] = useState("dark");

    // Memoize value to prevent unnecessary re-renders (Advanced Tip)
    const contextValue = useMemo(() => ({ theme, setTheme }), [theme]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8 pb-20">
            <div className="max-w-5xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 border-b border-slate-700 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
                        4. useContext Hook
                    </h1>
                    <p className="text-xl text-slate-400 italic">
                        "Consume specific data from deep within the component tree without prop drilling."
                    </p>
                </div>

                {/* 1. What is useContext? */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-purple-500 pl-4">What is useContext?</h2>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <p className="text-lg text-slate-300 mb-4">
                            useContext is a React Hook that allows a component to consume data from a Context directly, without passing props manually through every level of the component tree.
                        </p>
                        <div className="bg-purple-900/30 p-4 rounded-lg border border-purple-500/30">
                            <h3 className="text-purple-300 font-bold mb-2">📌 Interview Definition</h3>
                            <p className="text-slate-200">
                                useContext is a hook used to access shared or global data from React Context without prop drilling.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 2. Prop Drilling & Why */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 The Problem: Prop Drilling</h2>
                        <div className="bg-slate-800 p-6 rounded-xl h-full border border-slate-700">
                            <p className="text-slate-400 mb-4">Data usually flows Parent &rarr; Child via props. When deep components need data, passing props through intermediate levels is messy.</p>
                            <ul className="space-y-3 text-sm">
                                <li className="flex gap-2 text-red-400">
                                    <strong>❌ Without useContext:</strong> Props passed manually through many levels. Hard to maintain.
                                </li>
                                <li className="flex gap-2 text-green-400">
                                    <strong>✅ With useContext:</strong> Access data directly. Cleaner centralized code.
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Internals & Use Cases</h2>
                        <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm border border-slate-800 flex flex-col justify-center h-full">
                            <p className="text-slate-400 mb-2">Context uses React's fiber tree to propagate updates.</p>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 ml-2">
                                <li>Theme (dark/light)</li>
                                <li>User Authentication</li>
                                <li>Language Selection</li>
                                <li>App Settings</li>
                            </ul>
                            <p className="mt-4 text-purple-400 text-xs italic">📌 When context value changes &rarr; all consumers re-render.</p>
                        </div>
                    </section>
                </div>

                {/* 3. The 3 Steps */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">🔹 Steps to Use useContext</h2>
                    <div className="grid md:grid-cols-3 gap-4 font-mono text-xs">
                        <div className="bg-slate-950 p-4 rounded-xl border-t-4 border-purple-500">
                            <strong className="block text-white text-base mb-2 font-sans">Step 1: Create</strong>
                            <span className="text-slate-400">const ThemeContext = createContext();</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-xl border-t-4 border-purple-500">
                            <strong className="block text-white text-base mb-2 font-sans">Step 2: Provide</strong>
                            <span className="text-slate-400">&lt;ThemeContext.Provider value="dark"&gt;</span>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-xl border-t-4 border-purple-500">
                            <strong className="block text-white text-base mb-2 font-sans">Step 3: Consume</strong>
                            <span className="text-slate-400">const theme = useContext(ThemeContext);</span>
                        </div>
                    </div>
                </section>

                {/* 4. Live Example */}
                <ThemeContext.Provider value={contextValue}>
                    <section className="space-y-8">
                        <h2 className="text-2xl font-bold text-white">🔹 Live Example</h2>
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-semibold text-purple-300 mb-4">Passing Theme Deeply</h3>
                            <div className="flex flex-col gap-6">
                                <div className="bg-black/20 p-4 rounded-xl text-center">
                                    <p className="text-slate-400 mb-2">Parent Component (Provider)</p>
                                    <button
                                        onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
                                        className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded font-bold transition"
                                    >
                                        Toggle Theme in Provider
                                    </button>
                                </div>

                                {/* Visualizing nesting */}
                                <div className="p-4 border border-dashed border-slate-600 rounded m-4">
                                    <p className="text-slate-500 text-xs mb-2">Intermediate Component (No Pros Passed Here)</p>
                                    <GrandChildComponent />
                                </div>
                            </div>
                        </div>
                    </section>
                </ThemeContext.Provider>

                {/* 5. Comparisons & Performance */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h2 className="text-xl font-bold text-white mb-4">🔹 Comparisons</h2>
                        <table className="w-full text-left text-sm text-slate-400 mb-6">
                            <thead><tr><th className="pb-2 text-white">vs Props</th><th></th></tr></thead>
                            <tbody>
                                <tr><td>useContext</td><td>Avoids Prop Drilling, Global</td></tr>
                                <tr><td>Props</td><td>Prop Drilling, Local</td></tr>
                            </tbody>
                        </table>
                        <table className="w-full text-left text-sm text-slate-400">
                            <thead><tr><th className="pb-2 text-white">vs Redux</th><th></th></tr></thead>
                            <tbody>
                                <tr><td>useContext</td><td>Built-in, Simple State, Small Apps</td></tr>
                                <tr><td>Redux</td><td>External, Complex State, Large Apps</td></tr>
                            </tbody>
                        </table>
                    </section>

                    <section className="bg-blue-900/10 p-6 rounded-xl border border-blue-500/30">
                        <h2 className="text-xl font-bold text-blue-400 mb-4">🔹 Performance & Tips</h2>
                        <ul className="space-y-3 text-sm text-slate-300">
                            <li className="flex gap-2">❌ <span className="text-slate-400"><strong>Bad Practice:</strong> Passing new object directly to value prop (causes re-renders).</span></li>
                            <li className="flex gap-2">✅ <span className="text-slate-400"><strong>Good Practice:</strong> Use <code>useMemo</code> to memoize the context value object.</span></li>
                            <li className="flex gap-2">✅ <span className="text-slate-400"><strong>Advanced:</strong> Combine with <code>useReducer</code> for complex state logic (Redux-lite).</span></li>
                            <li className="flex gap-2">🚫 <span className="text-slate-400"><strong>When NOT to use:</strong> Frequently changing data (performance issues) or large global state.</span></li>
                        </ul>
                    </section>
                </div>

                {/* 6. Interview Questions (Top 10) */}
                <section className="space-y-8 pt-8 border-t border-slate-700">
                    <h2 className="text-3xl font-extrabold text-white text-center">
                        🔥 Top 10 useContext Interview Questions
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { q: "1️⃣ What is useContext?", a: "Allows functional components to consume data from React Context without prop drilling." },
                            { q: "2️⃣ What problem does inside solve?", a: "It solves the 'Props Drilling' problem." },
                            { q: "3️⃣ What is prop drilling?", a: "Passing data through multiple intermediate components unnecessarily." },
                            { q: "4️⃣ When re-render happens?", a: "Whenever the context provider's value changes." },
                            { q: "5️⃣ Can it replace Redux?", a: "No. Suitable for simple global state (Theme, Auth), not complex state management." },
                            { q: "6️⃣ How many contexts per component?", a: "Any number." },
                            { q: "7️⃣ What if value updates?", a: "All consuming components re-render." },
                            { q: "8️⃣ Without Provider?", a: "Yes, it uses the default value defined in createContext(defaultValue)." },
                            { q: "9️⃣ Why useMemo?", a: "To prevent unnecessary re-renders when passing objects as context values." },
                            { q: "🔟 When NOT to use?", a: "For frequently updating data or very large global state (performance issues)." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-slate-800 p-5 rounded-lg border-l-4 border-purple-500 shadow hover:bg-slate-700/80 transition-colors">
                                <h3 className="font-bold text-white mb-2 text-sm">{item.q}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

// Helper Component for Demo
const GrandChildComponent = () => {
    const { theme } = useContext(ThemeContext);
    return (
        <div className={`p-4 rounded-xl border transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900 border-purple-500' : 'bg-white border-purple-900'}`}>
            <p className={theme === 'dark' ? 'text-white' : 'text-black'}>
                <strong>GrandChild Component:</strong> I accessed the theme directly!
            </p>
            <p className={`mt-2 font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-purple-700'}`}>
                Current Theme: {theme.toUpperCase()}
            </p>
        </div>
    )
}

export default UseContextPage;
