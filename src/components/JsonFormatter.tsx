"use client";
import { useState } from "react";

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const format = () => {
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, 2));
      setError("");
    } catch (e: any) { setError(e.message); }
  };

  const minify = () => {
    try {
      setOutput(JSON.stringify(JSON.parse(input)));
      setError("");
    } catch (e: any) { setError(e.message); }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button onClick={format} className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm">Format</button>
        <button onClick={minify} className="px-3 py-1.5 bg-gray-600 text-white rounded text-sm">Minify</button>
      </div>
      <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste JSON here..."
        className="w-full h-40 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <textarea value={output} readOnly placeholder="Output..."
        className="w-full h-40 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800 bg-gray-50 dark:bg-gray-900" />
    </div>
  );
}
