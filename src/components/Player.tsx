"use client";

import { useState } from "react";

export default function Player() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(30);
    const [volume, setVolume] = useState(70);

    return (
        <div
            className="w-full fixed bottom-0 left-0 z-40 flex flex-col"
            style={{
                backgroundColor: "var(--bg-secondary)",
                borderTop: "1px solid var(--border-color)",
            }}
        >

            <div className="flex flex-row items-center px-3 pt-2 pb-1 gap-2">


                <div className="flex gap-2 items-center flex-1 min-w-0">
                    <div className="bg-zinc-700 w-9 h-9 rounded-md shrink-0" />
                    <div className="min-w-0">
                        <p className="text-xs font-semibold truncate" style={{ color: "var(--text-primary)" }}>
                            Song Name
                        </p>
                        <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>
                            Artist
                        </p>
                    </div>
                </div>


                <div className="flex gap-3 items-center shrink-0">
                    <button style={{ color: "var(--text-secondary)" }}>
                        <i className="fa-solid fa-backward-step text-sm" />
                    </button>
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        style={{ color: "var(--text-primary)" }}
                    >
                        <i className={`fa-solid ${isPlaying ? "fa-pause" : "fa-play"} text-base`} />
                    </button>
                    <button style={{ color: "var(--text-secondary)" }}>
                        <i className="fa-solid fa-forward-step text-sm" />
                    </button>
                </div>


                <div className="flex items-center gap-1 shrink-0 ml-1">
                    <i
                        className="fa-solid fa-volume-low text-xs"
                        style={{ color: "var(--text-secondary)" }}
                    />
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="accent-green-500 h-1 w-14 sm:w-20"
                    />
                </div>
            </div>


            <div className="flex items-center gap-2 px-3 pb-2">
                <span className="text-xs shrink-0" style={{ color: "var(--text-secondary)" }}>
                    1:20
                </span>
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="flex-1 accent-green-500 h-1"
                />
                <span className="text-xs shrink-0" style={{ color: "var(--text-secondary)" }}>
                    3:45
                </span>
            </div>
        </div>
    );
}
