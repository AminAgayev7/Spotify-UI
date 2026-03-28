"use client";

import { useState } from "react";
type sideBarProps = {
    open: boolean,
}

const playlists = [
    { id: 1, name: "Liked Songs", count: "234 songs" },
    { id: 2, name: "Chill Vibes", count: "45 songs" },
    { id: 3, name: "Workout Mix", count: "67 songs" },
    { id: 4, name: "Late Night", count: "23 songs" },
    { id: 5, name: "Top Hits", count: "89 songs" },
];

export default function Sidebar({ open }: sideBarProps) {
    const [active, setActive] = useState(1);

    return (
        <>
            {/* Overlay — mobilde sidebar açıq olanda arxa fondu tut */}
            {open && (
                <div className="fixed inset-0 z-20 sm:hidden" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} />
            )}

            <aside
                className={`
                    w-4/5 max-w-xs sm:w-64 h-full fixed left-0 flex flex-col gap-2 p-4 overflow-y-auto
                    transition-transform duration-300 z-30
                    ${open ? "translate-x-0" : "-translate-x-full"}
                `}
                style={{
                    backgroundColor: "var(--bg-secondary)",
                    top: "3.5rem",     
                    bottom: "5rem",     
                }}
            >
                <div className="flex flex-col gap-1 mb-6">
                    {["Home", "Search", "Your Library"].map((item) => (
                        <button
                            key={item}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-zinc-700"
                            style={{ color: "var(--text-primary)" }}
                        >
                            <span>{item}</span>
                        </button>
                    ))}
                </div>

                <div className="w-full h-px mb-4" style={{ backgroundColor: "var(--bg-primary)" }} />

                <div className="flex items-center justify-between px-3 mb-2">
                    <span className="text-xs font-semibold tracking-wider" style={{ color: "var(--text-secondary)" }}>
                        PLAYLISTS
                    </span>
                    <button
                        className="text-xl font-light hover:text-green-500 transition-all"
                        style={{ color: "var(--text-secondary)" }}
                    >
                        +
                    </button>
                </div>

                <div className="flex flex-col gap-1">
                    {playlists.map((playlist) => (
                        <button
                            key={playlist.id}
                            onClick={() => setActive(playlist.id)}
                            className="flex flex-col items-start px-3 py-2 rounded-lg text-sm transition-all"
                            style={{
                                backgroundColor: active === playlist.id ? "var(--bg-primary)" : "transparent",
                                color: active === playlist.id ? "var(--text-primary)" : "var(--text-secondary)",
                            }}
                        >
                            <span className="font-medium">{playlist.name}</span>
                            <span className="text-xs">{playlist.count}</span>
                        </button>
                    ))}
                </div>
            </aside>
        </>
    );
}
