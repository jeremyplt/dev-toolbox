"use client";

import { useState } from "react";
import { JsonFormatter } from "@/components/JsonFormatter";
import { Base64Tool } from "@/components/Base64Tool";
import { RegexTester } from "@/components/RegexTester";
import { ColorPicker } from "@/components/ColorPicker";
import { UrlEncoder } from "@/components/UrlEncoder";
import { HashGenerator } from "@/components/HashGenerator";

const TOOLS = [
  { id: "json", label: "JSON Formatter", icon: "📋", component: JsonFormatter },
  { id: "base64", label: "Base64", icon: "🔐", component: Base64Tool },
  { id: "regex", label: "Regex Tester", icon: "🔍", component: RegexTester },
  { id: "color", label: "Color Picker", icon: "🎨", component: ColorPicker },
  { id: "url", label: "URL Encoder", icon: "🔗", component: UrlEncoder },
  { id: "hash", label: "Hash Generator", icon: "#️⃣", component: HashGenerator },
];

export default function Home() {
  const [activeTool, setActiveTool] = useState("json");
  const ActiveComponent = TOOLS.find((t) => t.id === activeTool)?.component || JsonFormatter;

  return (
    <main className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-56 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h1 className="font-bold text-lg">🧰 Dev Toolbox</h1>
        </div>
        <nav className="p-2 space-y-1">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeTool === tool.id
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <span className="mr-2">{tool.icon}</span>
              {tool.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">
          {TOOLS.find((t) => t.id === activeTool)?.icon}{" "}
          {TOOLS.find((t) => t.id === activeTool)?.label}
        </h2>
        <ActiveComponent />
      </div>
    </main>
  );
}
