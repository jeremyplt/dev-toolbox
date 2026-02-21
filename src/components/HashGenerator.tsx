"use client";
import { useState } from "react";

export function HashGenerator() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});

  const generate = async () => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const results: Record<string, string> = {};
    for (const algo of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) {
      const hash = await crypto.subtle.digest(algo, data);
      results[algo] = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    setHashes(results);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Text to hash..."
          className="flex-1 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
        <button onClick={generate} className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm">Hash</button>
      </div>
      <div className="space-y-2">
        {Object.entries(hashes).map(([algo, hash]) => (
          <div key={algo} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => navigator.clipboard.writeText(hash)}>
            <p className="text-xs text-gray-500">{algo}</p>
            <p className="font-mono text-xs break-all">{hash}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
