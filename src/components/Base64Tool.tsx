"use client";
import { useState } from "react";

export function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const encode = () => { try { setOutput(btoa(input)); } catch { setOutput("Error encoding"); } };
  const decode = () => { try { setOutput(atob(input)); } catch { setOutput("Error decoding"); } };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button onClick={encode} className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm">Encode</button>
        <button onClick={decode} className="px-3 py-1.5 bg-gray-600 text-white rounded text-sm">Decode</button>
      </div>
      <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Input..."
        className="w-full h-32 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
      <textarea value={output} readOnly placeholder="Output..."
        className="w-full h-32 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800 bg-gray-50 dark:bg-gray-900" />
    </div>
  );
}
