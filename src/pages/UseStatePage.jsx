import React, { useState } from 'react';

const UseStatePage = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);

    // Counter Handling
    const handleIncrease = () => {
        setCount(count + 1);
    };

    const increaseTwice = () => {
        setCount(prev => prev + 1);
        setCount(prev => prev + 1);
    };

    const addItem = () => {
        setItems(prev => [...prev, "New Item " + (prev.length + 1)]);
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8 pb-20">
            <div className="max-w-5xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 border-b border-slate-700 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                        1. useState Hook
                    </h1>
                    <p className="text-xl text-slate-400 italic">
                        "The Hook that lets you add React state to functional components."
                    </p>
                </div>

                {/* 1. What is useState? */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">What is useState?</h2>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <p className="text-lg text-slate-300 mb-4">
                            useState is a React Hook that allows us to add state (data that can change) to functional components.
                            Before hooks, state was only available in class components. With useState, we can manage state inside function components easily.
                        </p>
                        <div className="bg-blue-900/30 p-4 rounded-lg border border-blue-500/30">
                            <h3 className="text-blue-300 font-bold mb-2">📌 Interview Definition</h3>
                            <p className="text-slate-200">
                                useState is a hook that is used to create and manage state in functional components and re-render the component whenever the state changes.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 2. Why & Syntax */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Why useState is used?</h2>
                        <div className="bg-slate-800 p-6 rounded-xl h-full">
                            <p className="text-slate-400 mb-4">Normal JS variables do NOT update the UI when changed.</p>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center gap-2 text-red-400">
                                    <span>❌ Without useState:</span> Data changes &rarr; UI does NOT update
                                </li>
                                <li className="flex items-center gap-2 text-green-400">
                                    <span>✅ With useState:</span> Data changes &rarr; React re-renders &rarr; UI Updates
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Syntax</h2>
                        <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm border border-slate-800 flex flex-col justify-center h-full">
                            <p className="text-yellow-300 mb-2">const [state, setState] = useState(initialValue);</p>
                            <ul className="space-y-2 text-slate-500 mt-2">
                                <li><strong className="text-blue-400">state</strong>: current value</li>
                                <li><strong className="text-green-400">setState</strong>: function to update state</li>
                                <li><strong className="text-purple-400">initialValue</strong>: starting value</li>
                            </ul>
                        </div>
                    </section>
                </div>

                {/* 3. Deep Internals */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">🔹 How useState Works Internally (Deep)</h2>
                    <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700">
                        <ol className="list-decimal list-inside space-y-2 text-slate-300">
                            <li>React stores the state value internally.</li>
                            <li>When <code>setState</code> is called, React <strong>schedules a re-render</strong>.</li>
                            <li>The State value is updated.</li>
                            <li>The UI is updated with the new state (Virtual DOM diffing).</li>
                            <li className="text-yellow-400 font-semibold pt-2">React does NOT update immediately (Asynchronous).</li>
                        </ol>
                    </div>
                </section>

                {/* 4. Examples */}
                <section className="space-y-8">
                    <h2 className="text-2xl font-bold text-white">🔹 Interactive Examples</h2>

                    {/* Counter Example */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-cyan-300 mb-4">Example 1: Counter App</h3>
                        <div className="flex gap-8 items-center">
                            <div className="bg-slate-950 p-4 rounded text-xs font-mono flex-1 text-slate-300">
                                {`const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount(count + 1); // Updates state & re-renders
  };

  return (
      <h2>Count: {count}</h2>
      <button onClick={handleIncrease}>Increase</button>
  );
};`}
                            </div>
                            <div className="flex flex-col items-center justify-center p-6 bg-black/20 rounded-xl min-w-[200px]">
                                <h2 className="text-3xl font-bold mb-4 text-white">Count: {count}</h2>
                                <button onClick={handleIncrease} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold">Increase</button>
                            </div>
                        </div>
                    </div>

                    {/* Functional Update */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-purple-300 mb-4">🔹 Functional Update (Very Important)</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-red-400 font-bold mb-2">❌ Problem</p>
                                <code className="block bg-slate-950 p-3 rounded text-xs text-red-300 mb-2">
                                    setCount(count + 1);<br />
                                    setCount(count + 1);
                                </code>
                                <p className="text-slate-500 text-sm">Output increases only by 1 because `count` is stale.</p>
                            </div>
                            <div>
                                <p className="text-green-400 font-bold mb-2">✅ Solution</p>
                                <code className="block bg-slate-950 p-3 rounded text-xs text-green-300 mb-2">
                                    setCount(prev =&gt; prev + 1);<br />
                                    setCount(prev =&gt; prev + 1);
                                </code>
                                <p className="text-slate-500 text-sm">Output increases by 2. `prev` gives latest value.</p>
                            </div>
                        </div>
                        <div className="mt-4 text-center">
                            <button onClick={increaseTwice} className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded font-bold">
                                Try Logic (Updates +2)
                            </button>
                            <p className="text-white mt-2 font-bold">Current: {count}</p>
                        </div>
                    </div>

                    {/* String & Array Examples */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-2">String State</h3>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Type name..."
                                className="w-full bg-slate-900 border border-slate-600 p-2 rounded text-white mb-2"
                            />
                            <p className="text-blue-300">Name: {name}</p>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-2">Array State</h3>
                            <button onClick={addItem} className="bg-green-600 text-white px-3 py-1 rounded text-sm mb-2">Add Item</button>
                            <ul className="list-disc list-inside text-slate-400 text-sm max-h-32 overflow-y-auto">
                                {items.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 5. Common Mistakes */}
                <section className="bg-red-900/10 p-6 rounded-xl border border-red-500/30">
                    <h2 className="text-xl font-bold text-red-400 mb-4">🔹 Common Mistakes with useState</h2>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="bg-black/30 p-3 rounded">
                            <strong className="block text-red-300 mb-1">❌ Direct Mutation</strong>
                            <code className="text-slate-400">count++;</code>
                        </div>
                        <div className="bg-black/30 p-3 rounded">
                            <strong className="block text-red-300 mb-1">❌ Using immediately</strong>
                            <code className="text-slate-400">setCount(1); console.log(count);</code>
                        </div>
                        <div className="bg-black/30 p-3 rounded">
                            <strong className="block text-red-300 mb-1">❌ Object Merge</strong>
                            <code className="text-slate-400">setUser({'{name: "Jan"}'}) // Wipes other keys!</code>
                        </div>
                    </div>
                </section>

                {/* 6. Interview Questions (The 20 Questions) */}
                <section className="space-y-8 pt-8 border-t border-slate-700">
                    <h2 className="text-3xl font-extrabold text-white text-center">
                        🔥 Top 20 useState Interview Questions
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { q: "1️⃣ What is useState?", a: "A React Hook used to add and manage state in functional components. Updates trigger re-renders." },
                            { q: "2️⃣ Why do we need it?", a: "Normal variables don't trigger UI updates. useState allows React to track changes." },
                            { q: "3️⃣ What does it return?", a: "An array: [currentValue, updateFunction]." },
                            { q: "4️⃣ Is it sync or async?", a: "Asynchronous. React batches updates for performance." },
                            { q: "5️⃣ Why re-render?", a: "To reflect the updated state in the UI using Virtual DOM diffing." },
                            { q: "6️⃣ Why not update directly?", a: "React won't know data changed, so no re-render happens." },
                            { q: "7️⃣ What is functional update?", a: "setCount(prev => prev + 1). Uses previous state to calculate next state." },
                            { q: "8️⃣ When to use functional update?", a: "When new state depends on previous state or multiple updates happen." },
                            { q: "9️⃣ How to update object?", a: "Copy previous state: setUser(prev => ({ ...prev, name: 'Jan' }));" },
                            { q: "🔟 How to update array?", a: "Create new array: setItems(prev => [...prev, newItem]);" },
                            { q: "1️⃣1️⃣ Why call at top level?", a: "React relies on call order to associate state with hooks." },
                            { q: "1️⃣2️⃣ Multiple useStates?", a: "Yes, you can use as many as needed for different state pieces." },
                            { q: "1️⃣3️⃣ What is batching?", a: "React groups multiple state updates into a single re-render." },
                            { q: "1️⃣4️⃣ Setting same value?", a: "React compares values (Object.is) and skips re-render if identical." },
                            { q: "1️⃣5️⃣ Lazy initialization?", a: "useState(() => expensive()). Runs function only on first render." },
                            { q: "1️⃣6️⃣ useState vs useRef?", a: "useState triggers re-render, useRef does not. Use useRef for non-UI data." },
                            { q: "1️⃣7️⃣ When NOT to use?", a: "If data doesn't affect UI, or for DOM access (use useRef)." },
                            { q: "1️⃣8️⃣ Access immediately?", a: "No, state update is async. Use useEffect to react to changes." },
                            { q: "1️⃣9️⃣ Global or Local?", a: "Local to the component instance." },
                            { q: "2️⃣0️⃣ What problem does it solve?", a: "Enables state in functional components without converting to class." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-slate-800 p-5 rounded-lg border-l-4 border-cyan-500 shadow hover:bg-slate-700/80 transition-colors">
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

export default UseStatePage;
