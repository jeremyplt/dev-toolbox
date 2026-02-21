"use client";
import { useState } from "react";

export function ColorPicker() {
  const [color, setColor] = useState("#3b82f6");

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  const hexToHsl = (hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rn: h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6; break;
        case gn: h = ((bn - rn) / d + 2) / 6; break;
        case bn: h = ((rn - gn) / d + 4) / 6; break;
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);

  const copy = (text: string) => navigator.clipboard.writeText(text);

  const formats = [
    { label: "HEX", value: color },
    { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-4 items-center">
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)}
          className="w-20 h-20 rounded-xl cursor-pointer" />
        <input type="text" value={color} onChange={(e) => setColor(e.target.value)}
          className="font-mono text-lg rounded-lg border px-3 py-2 dark:bg-gray-800 w-40" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {formats.map((f) => (
          <button key={f.label} onClick={() => copy(f.value)}
            className="text-left p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <p className="text-xs text-gray-500">{f.label}</p>
            <p className="font-mono text-sm">{f.value}</p>
            <p className="text-[10px] text-gray-400">Click to copy</p>
          </button>
        ))}
      </div>
      <div className="h-20 rounded-xl" style={{ backgroundColor: color }} />
    </div>
  );
}
