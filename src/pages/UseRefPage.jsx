import React, { useState, useEffect, useRef } from 'react';

const UseRefPage = () => {
    // Example 1: DOM Access
    const inputRef = useRef(null);
    const handleFocus = () => {
        inputRef.current.focus();
    };

    // Example 2: Previous State
    const [count, setCount] = useState(0);
    const prevCount = useRef();

    useEffect(() => {
        prevCount.current = count;
    }, [count]); // Update ref after render

    // Example 3: Render Count (Mutable Value)
    const renderCount = useRef(0);
    useEffect(() => {
        renderCount.current++;
    });

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8 pb-20">
            <div className="max-w-5xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 border-b border-slate-700 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                        3. useRef Hook
                    </h1>
                    <p className="text-xl text-slate-400 italic">
                        "Persist values between renders without causing re-renders."
                    </p>
                </div>

                {/* 1. What is useRef? */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-teal-500 pl-4">What is useRef?</h2>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <p className="text-lg text-slate-300 mb-4">
                            useRef is a React Hook that creates a <strong>mutable reference object</strong> which persists across renders and does NOT cause a re-render when updated.
                        </p>
                        <div className="bg-teal-900/30 p-4 rounded-lg border border-teal-500/30">
                            <h3 className="text-teal-300 font-bold mb-2">📌 Interview Definition</h3>
                            <p className="text-slate-200">
                                useRef is a hook used to store mutable values and access DOM elements directly without triggering a re-render.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 2. Key Characteristics & Why */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Key Characteristics</h2>
                        <div className="bg-slate-800 p-6 rounded-xl h-full border border-slate-700">
                            <ul className="space-y-3 text-sm text-slate-300">
                                <li className="flex items-center gap-2">
                                    <span className="text-teal-400 font-bold">1.</span> Returns an object: <code className="bg-slate-950 px-1 rounded">&#123; current: value &#125;</code>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-teal-400 font-bold">2.</span> Value persists between renders
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-teal-400 font-bold">3.</span> Updating <code>.current</code> does <strong>NOT</strong> cause re-render
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-teal-400 font-bold">4.</span> Same object reference is maintained
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Why We Need It?</h2>
                        <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm border border-slate-800 flex flex-col justify-center h-full">
                            <p className="text-slate-400 mb-2">React re-renders when state changes. But sometimes we want to:</p>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 ml-2">
                                <li>Store data <span className="text-yellow-400">without affecting UI</span></li>
                                <li>Store data <span className="text-yellow-400">without re-rendering</span></li>
                                <li>Access DOM elements directly</li>
                            </ul>
                            <p className="mt-4 text-teal-400 font-bold border-t border-slate-800 pt-2">👉 useRef solves this problem.</p>
                        </div>
                    </section>
                </div>

                {/* 3. Internals */}
                <section className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                    <h2 className="text-xl font-bold text-white mb-4">🔹 How useRef Works Internally</h2>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                        <div className="bg-slate-800 p-4 rounded-lg">
                            <span className="text-2xl mb-2 block">🏗️</span>
                            <p className="text-sm">React creates a single reference object</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg">
                            <span className="text-2xl mb-2 block">💾</span>
                            <p className="text-sm">Object stays the same across renders</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg">
                            <span className="text-2xl mb-2 block">🔄</span>
                            <p className="text-sm">Only <code>.current</code> value changes</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-green-500/50">
                            <span className="text-2xl mb-2 block">🚫</span>
                            <p className="text-sm text-green-300">React does NOT track for rendering</p>
                        </div>
                    </div>
                </section>

                {/* 4. Examples */}
                <section className="space-y-8">
                    <h2 className="text-2xl font-bold text-white">🔹 Real-World Examples</h2>

                    {/* Example 1: DOM Access */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-teal-300 mb-4">Example 1: Access DOM Element</h3>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="bg-slate-950 p-4 rounded text-xs font-mono flex-1 text-slate-300">
                                {`const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus(); // Direct DOM access
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleFocus}>Focus</button>
    </>
  );
};`}
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center bg-black/20 p-6 rounded-xl gap-4">
                                <input
                                    ref={inputRef}
                                    placeholder="I will be focused..."
                                    className="bg-slate-700 p-2 rounded text-white border border-slate-600 focus:border-teal-500 outline-none w-full max-w-xs"
                                />
                                <button onClick={handleFocus} className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded font-bold transition">
                                    Focus Input
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Example 2: Previuos State */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-purple-300 mb-4">Example 2: Store Previous State</h3>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="bg-slate-950 p-4 rounded text-xs font-mono flex-1 text-slate-300">
                                {`const Counter = () => {
  const [count, setCount] = useState(0);
  const prevCount = useRef();

  useEffect(() => {
    prevCount.current = count; // Updates AFTER render
  });

  return (
      <h2>Current: {count}</h2>
      <h3>Previous: {prevCount.current}</h3>
  );
};`}
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center bg-black/20 p-6 rounded-xl gap-2">
                                <div className="text-center mb-4">
                                    <h2 className="text-2xl font-bold text-white">Current: {count}</h2>
                                    <h3 className="text-xl text-slate-400">Previous: {prevCount.current}</h3>
                                </div>
                                <button onClick={() => setCount(count + 1)} className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded font-bold transition">
                                    Increase Count
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Example 3: Mutable Value */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-yellow-300 mb-2">Example 3: Store Mutable Value (No Re-render)</h3>
                        <p className="text-slate-400 mb-4">Total Renders: {renderCount.current} (Including this one)</p>
                        <p className="text-xs text-slate-500 italic">This number increments silently on every render without causing another render loop.</p>
                    </div>
                </section>

                {/* 5. Comparisons & Mistakes */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h2 className="text-xl font-bold text-white mb-4">🔹 useRef vs useState vs Variable</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-400">
                                <thead className="text-slate-200 border-b border-slate-600">
                                    <tr>
                                        <th className="pb-2">Feature</th>
                                        <th className="pb-2">useState</th>
                                        <th className="pb-2">useRef</th>
                                        <th className="pb-2">Variable</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    <tr><td className="py-2">Persist Value</td><td>✅</td><td>✅</td><td>❌</td></tr>
                                    <tr><td className="py-2">Cause Re-render</td><td>✅</td><td>❌</td><td>❌</td></tr>
                                    <tr><td className="py-2">Mutable</td><td>❌</td><td>✅</td><td>✅</td></tr>
                                    <tr><td className="py-2">DOM Access</td><td>❌</td><td>✅</td><td>❌</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="bg-red-900/10 p-6 rounded-xl border border-red-500/30">
                        <h2 className="text-xl font-bold text-red-400 mb-4">🔹 Common Mistakes</h2>
                        <ul className="space-y-3 text-sm text-slate-300">
                            <li className="flex gap-2">❌ <span className="text-slate-400">Expecting UI to update when Ref changes.</span></li>
                            <li className="flex gap-2">❌ <span className="text-slate-400">Using ref instead of state for reactive data.</span></li>
                            <li className="flex gap-2">❌ <span className="text-slate-400">Mutating DOM directly unnecessarily.</span></li>
                            <li className="flex gap-2">❌ <span className="text-slate-400">Using ref in render logic (reading/writing during render).</span></li>
                        </ul>
                    </section>
                </div>

                {/* 6. Interview Questions (Top 10) */}
                <section className="space-y-8 pt-8 border-t border-slate-700">
                    <h2 className="text-3xl font-extrabold text-white text-center">
                        🔥 Top 10 useRef Interview Questions
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { q: "1️⃣ What is useRef?", a: "A hook returning a mutable reference object that persists across renders without re-rendering." },
                            { q: "2️⃣ Why no re-render?", a: "React doesn't track .current property mutations during reconciliation." },
                            { q: "3️⃣ What does it return?", a: "An object: { current: value }." },
                            { q: "4️⃣ When to use vs useState?", a: "When value doesn't affect UI and updates shouldn't trigger re-renders." },
                            { q: "5️⃣ Can we access DOM?", a: "Yes, it is the primary way to access DOM elements in functional components." },
                            { q: "6️⃣ Difference vs useState?", a: "useRef: No re-render, Mutable. useState: Re-renders, Immutable updates." },
                            { q: "7️⃣ Store previous state?", a: "Yes, because ref values persist across renders." },
                            { q: "8️⃣ Is it synchronous?", a: "Yes, updating .current is synchronous and immediate." },
                            { q: "9️⃣ Use in loops/conditions?", a: "No, hooks must always be called at the top level." },
                            { q: "🔟 Common use cases?", a: "DOM access, timers, storing previous values, performance optimization." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-slate-800 p-5 rounded-lg border-l-4 border-teal-500 shadow hover:bg-slate-700/80 transition-colors">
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

export default UseRefPage;
