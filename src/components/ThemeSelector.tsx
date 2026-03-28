"use client";

import { useTheme } from "@/components/ThemeProvider";

const themes = [
    { value: "dark", label: "🌙 Dark" },
    { value: "light", label: "☀️ Light" },
    { value: "high-contrast", label: "⚡ High Contrast" },
] as const;

export default function ThemeSelector(){
    const { theme, setTheme } = useTheme();

    return (
        <div className="flex gap-3 justify-center">
            {themes.map((t) => (
                <button
                    key={t.value}
                    onClick={() => setTheme(t.value)}
                    className="px-6 py-2 rounded-full  text-xs transition-all"
                    style={{
                        backgroundColor:
                            theme === t.value ? "var(--accent)" : "transparent",
                        color:
                            theme === t.value ? "#000000" : "var(--text-secondary)",
                        border: "1px solid var(--accent)",
                    }}
                >
                    {t.label}
                </button>
            ))}
        </div>
    );
}