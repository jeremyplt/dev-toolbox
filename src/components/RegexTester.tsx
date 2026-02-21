"use client";
import { useState, useMemo } from "react";

export function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("");

  const matches = useMemo(() => {
    if (!pattern || !text) return [];
    try {
      const regex = new RegExp(pattern, flags);
      const results: { match: string; index: number; groups?: Record<string, string> }[] = [];
      let m;
      if (flags.includes("g")) {
        while ((m = regex.exec(text)) !== null) {
          results.push({ match: m[0], index: m.index, groups: m.groups });
          if (!m[0]) break;
        }
      } else {
        m = regex.exec(text);
        if (m) results.push({ match: m[0], index: m.index, groups: m.groups });
      }
      return results;
    } catch { return []; }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input type="text" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="Regex pattern"
          className="flex-1 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
        <input type="text" value={flags} onChange={(e) => setFlags(e.target.value)} placeholder="Flags"
          className="w-20 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Test string..."
        className="w-full h-32 font-mono text-sm rounded-lg border px-3 py-2 dark:bg-gray-800" />
      <div className="text-sm">
        <p className="font-semibold">{matches.length} matches</p>
        <div className="space-y-1 mt-1 max-h-40 overflow-y-auto">
          {matches.map((m, i) => (
            <div key={i} className="bg-green-50 dark:bg-green-900/20 rounded px-2 py-1 font-mono text-xs">
              <span className="text-green-700 dark:text-green-400">{m.match}</span>
              <span className="text-gray-400 ml-2">at index {m.index}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
