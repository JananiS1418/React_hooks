import React from 'react';

const DifferencePage = () => {

    const masterComparison = {
        title: "🔥 The Ultimate Hook Comparison",
        headers: ["Aspect", "useState", "useEffect", "useRef", "useContext"],
        rows: [
            [
                "Primary purpose",
                "useState is used to manage component state where changes should update the UI.",
                "useEffect is used to handle side effects like API calls, subscriptions, and timers after render.",
                "useRef is used to store mutable values that persist across renders without affecting UI.",
                "useContext is used to share data globally across components without prop drilling."
            ],
            [
                "Re-render behavior",
                "When the state value changes, the component re-renders to reflect updated UI.",
                "useEffect does not cause re-render; it runs after rendering is completed.",
                "Changing .current value does not trigger re-render.",
                "When context value changes, all consuming components re-render."
            ],
            [
                "Data storage",
                "Stores UI-related data such as form values, counters, or toggles.",
                "Does not store data; it only executes logic after rendering.",
                "Stores non-UI data like timers, previous values, or DOM references.",
                "Stores shared/global data like theme, authentication, or user info."
            ],
            [
                "Lifecycle behavior",
                "Does not handle lifecycle methods; only manages state.",
                "Handles lifecycle behavior and replaces class lifecycle methods using dependencies.",
                "Has no lifecycle behavior and remains constant across renders.",
                "Does not manage lifecycle; only provides shared data access."
            ],
            [
                "DOM access",
                "Cannot access DOM elements directly.",
                "Does not provide direct DOM access.",
                "Can directly access DOM elements using ref attribute.",
                "Cannot access DOM elements."
            ],
            [
                "Scope",
                "State is local to the component where it is declared.",
                "Effect logic is local to the component.",
                "Ref value is local to the component.",
                "Data is global within the Provider and shared across components."
            ],
            [
                "Performance",
                "Medium performance impact due to re-render on state update.",
                "Medium impact depending on dependencies and logic.",
                "High performance because updates do not trigger re-render.",
                "Lower performance if overused because all consumers re-render."
            ],
            [
                "Main usage",
                "Used in forms, counters, toggles, and UI state handling.",
                "Used for API calls, event listeners, timers, and subscriptions.",
                "Used for input focus, timers, and storing previous values.",
                "Used for theme, authentication, language, and global settings."
            ]
        ],
        color: "indigo"
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8 pb-20">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 text-center border-b border-slate-700 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
                        Hook vs Hook
                    </h1>
                    <p className="text-xl text-slate-400">
                        Detailed breakdown of when to use what.
                    </p>
                </div>

                {/* Master Table */}
                <div className="space-y-4 bg-slate-800/50 p-6 rounded-xl border border-indigo-500/30 overflow-hidden shadow-2xl shadow-indigo-500/10">
                    <h2 className="text-2xl font-bold text-indigo-300 border-l-4 border-indigo-500 pl-4 mb-6">
                        {masterComparison.title}
                    </h2>
                    <div className="overflow-x-auto rounded-lg">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead className="bg-slate-950 text-indigo-200">
                                <tr>
                                    {masterComparison.headers.map((h, i) => (
                                        <th key={i} className={`px-4 py-4 font-bold uppercase text-xs tracking-wider border-b border-indigo-900/50 ${i === 0 ? 'sticky left-0 bg-slate-950 z-10' : ''}`}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50">
                                {masterComparison.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-slate-800 transition-colors group">
                                        {row.map((cell, cIdx) => (
                                            <td key={cIdx} className={`px-4 py-4 text-sm align-top ${cIdx === 0 ? 'font-bold text-indigo-300 sticky left-0 bg-slate-900 group-hover:bg-slate-800 border-r border-slate-700 whitespace-nowrap' : 'text-slate-300 min-w-[200px]'}`}>
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DifferencePage;
