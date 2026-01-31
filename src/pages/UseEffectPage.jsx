import React, { useState, useEffect } from 'react';

const UseEffectPage = () => {
    const [users, setUsers] = useState([]);
    const [timerCount, setTimerCount] = useState(0);

    // Example 1: API Call
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data.slice(0, 3))); // Limit to 3
    }, []);

    // Example 2: Timer with Cleanup
    useEffect(() => {
        const timer = setInterval(() => {
            setTimerCount(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8 pb-20">
            <div className="max-w-5xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 border-b border-slate-700 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
                        2. useEffect Hook
                    </h1>
                    <p className="text-xl text-slate-400 italic">
                        "Handle side effects (API calls, timers, DOM) in functional components."
                    </p>
                </div>

                {/* 1. What is useEffect? */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-green-500 pl-4">What is useEffect?</h2>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <p className="text-lg text-slate-300 mb-4">
                            useEffect is a React Hook that is used to handle side effects in functional components.
                            Side effects are operations that happen outside the normal rendering process of React.
                        </p>
                        <div className="bg-green-900/30 p-4 rounded-lg border border-green-500/30">
                            <h3 className="text-green-300 font-bold mb-2">📌 Interview Definition</h3>
                            <p className="text-slate-200">
                                useEffect is a hook that allows us to perform side effects such as API calls, subscriptions, timers, and DOM updates in functional components.
                                It separates side-effect logic from rendering logic.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 2. Why & Internals */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 Why We Need It?</h2>
                        <div className="bg-slate-800 p-6 rounded-xl h-full">
                            <ul className="space-y-3 text-sm">
                                <li className="flex gap-2 text-red-400">
                                    <strong>❌ Without It:</strong> API calls run on every render, Timers leak memory, UI blocked.
                                </li>
                                <li className="flex gap-2 text-green-400">
                                    <strong>✅ With It:</strong> Controlled execution, Clean lifecycle, Better performance.
                                </li>
                            </ul>
                            <div className="mt-4 pt-4 border-t border-slate-700">
                                <strong className="text-white block mb-2">Common Side Effects:</strong>
                                <ul className="list-disc list-inside text-slate-400 text-sm">
                                    <li>Fetching data from APIs</li>
                                    <li>Setting timers (setTimeout)</li>
                                    <li>Subscriptions / Event Listeners</li>
                                    <li>Updating Document Title</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <h2 className="text-xl font-bold text-white">🔹 How it Works Internally</h2>
                        <div className="bg-slate-950 p-6 rounded-xl font-mono text-sm border border-slate-800 flex flex-col justify-center h-full">
                            <ol className="list-decimal list-inside space-y-3 text-slate-300">
                                <li>Component Renders</li>
                                <li>React updates the DOM</li>
                                <li><span className="text-green-400">useEffect</span> callback executes</li>
                                <li><span className="text-red-400">Cleanup</span> function runs:
                                    <ul className="pl-6 list-disc text-slate-500 mt-1">
                                        <li>Before next effect</li>
                                        <li>Or when unmounting</li>
                                    </ul>
                                </li>
                            </ol>
                            <p className="mt-4 text-yellow-300 text-xs italic">📌 Effects run AFTER paint, so they don't block UI.</p>
                        </div>
                    </section>
                </div>

                {/* 3. Types of useEffect (Dependency Array) */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">🔹 Types of useEffect (Dependency Array)</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h3 className="font-bold text-white mb-2">1️⃣ No Dependency</h3>
                            <code className="block bg-slate-950 p-2 rounded text-xs text-slate-300 mb-2">useEffect(() =&gt; &#123;&#125;);</code>
                            <p className="text-sm text-slate-400">Runs after <strong>every</strong> render.</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h3 className="font-bold text-white mb-2">2️⃣ Empty Array []</h3>
                            <code className="block bg-slate-950 p-2 rounded text-xs text-slate-300 mb-2">useEffect(() =&gt; &#123;&#125;, []);</code>
                            <p className="text-sm text-slate-400">Runs <strong>only once</strong> (Mount).</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h3 className="font-bold text-white mb-2">3️⃣ With Dependencies</h3>
                            <code className="block bg-slate-950 p-2 rounded text-xs text-slate-300 mb-2">useEffect(() =&gt; &#123;&#125;, [count]);</code>
                            <p className="text-sm text-slate-400">Runs when <strong>count</strong> changes.</p>
                        </div>
                    </div>
                </section>

                {/* 4. Examples (API & Timer) */}
                <section className="space-y-8">
                    <h2 className="text-2xl font-bold text-white">🔹 Real-World Examples</h2>

                    {/* API Example */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-green-300 mb-4">Example 1: API Call</h3>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="bg-slate-950 p-4 rounded text-xs font-mono flex-1 text-slate-300">
                                {`useEffect(() => {
  fetch("https://api...")
    .then(res => res.json())
    .then(data => setUsers(data));
}, []); // [] = Runs once`}
                            </div>
                            <div className="flex-1 bg-black/20 p-4 rounded-xl">
                                <ul className="space-y-2">
                                    {users.length === 0 ? <li className="text-slate-500">Loading...</li> :
                                        users.map(user => (
                                            <li key={user.id} className="bg-slate-900/50 p-2 rounded border border-slate-700 text-sm flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-green-500"></span> {user.name}
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Timer Example */}
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-semibold text-purple-300 mb-4">Example 2: Timer & Cleanup</h3>
                        <div className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="bg-slate-950 p-4 rounded text-xs font-mono flex-1 text-slate-300 w-full">
                                {`useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  // Cleanup Function
  return () => {
    clearInterval(timer); // Stops timer on unmount
  };
}, []);`}
                            </div>
                            <div className="p-8 bg-black/20 rounded-xl min-w-[200px] text-center">
                                <p className="text-slate-400 text-sm mb-2">Time Active</p>
                                <h2 className="text-4xl font-bold text-white">{timerCount}s</h2>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. Common Mistakes & Lifecycle */}
                <div className="grid md:grid-cols-2 gap-8">
                    <section className="bg-red-900/10 p-6 rounded-xl border border-red-500/30">
                        <h2 className="text-xl font-bold text-red-400 mb-4">🔹 Common Mistakes</h2>
                        <ul className="space-y-3 text-sm text-slate-300">
                            <li className="flex gap-2">❌ <span className="text-slate-400">Using async directly: <code>useEffect(async () =&gt; ...)</code></span></li>
                            <li className="flex gap-2">✅ <span className="text-slate-400">Correct: Define async function inside.</span></li>
                            <li className="flex gap-2">❌ <span className="text-slate-400">Missing dependencies (Infinite loops).</span></li>
                            <li className="flex gap-2">❌ <span className="text-slate-400">Doing heavy calculations (blocks rendering).</span></li>
                        </ul>
                    </section>

                    <section className="bg-blue-900/10 p-6 rounded-xl border border-blue-500/30">
                        <h2 className="text-xl font-bold text-blue-400 mb-4">🔹 Class vs Hook</h2>
                        <table className="w-full text-left text-sm text-slate-400">
                            <thead><tr><th className="pb-2">Class Component</th><th className="pb-2">useEffect Equivalent</th></tr></thead>
                            <tbody className="divide-y divide-slate-700/50">
                                <tr><td className="py-2">componentDidMount</td><td className="py-2 font-mono text-xs">useEffect(..., [])</td></tr>
                                <tr><td className="py-2">componentDidUpdate</td><td className="py-2 font-mono text-xs">useEffect(..., [dep])</td></tr>
                                <tr><td className="py-2">componentWillUnmount</td><td className="py-2 font-mono text-xs">return () =&gt; cleanup</td></tr>
                            </tbody>
                        </table>
                    </section>
                </div>

                {/* 6. Interview Questions (Top 10) */}
                <section className="space-y-8 pt-8 border-t border-slate-700">
                    <h2 className="text-3xl font-extrabold text-white text-center">
                        🔥 Top 10 useEffect Interview Questions
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { q: "1️⃣ What is useEffect?", a: "A hook used to handle side effects in functional components." },
                            { q: "2️⃣ Why do we need it?", a: "To manage API calls, timers, and subscriptions without blocking UI." },
                            { q: "3️⃣ When does it run?", a: "After the component renders and the DOM updates." },
                            { q: "4️⃣ What is the dependency array?", a: "Controls when the effect re-runs (on state/prop changes)." },
                            { q: "5️⃣ If array is empty []?", a: "Runs only once after initial render (Mount)." },
                            { q: "6️⃣ If array is missing?", a: "Runs after EVERY render." },
                            { q: "7️⃣ Why is cleanup important?", a: "Prevents memory leaks from timers or listeners." },
                            { q: "8️⃣ Multiple useEffects?", a: "Yes, separated logic is better practice." },
                            { q: "9️⃣ Can we use async directly?", a: "No, useEffect must return a cleanup function, not a Promise." },
                            { q: "🔟 useEffect vs useLayoutEffect?", a: "useEffect is async (after paint). useLayoutEffect is sync (blocks paint)." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-slate-800 p-5 rounded-lg border-l-4 border-green-500 shadow hover:bg-slate-700/80 transition-colors">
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

export default UseEffectPage;
