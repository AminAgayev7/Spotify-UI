"use client";


import ThemeSelector from "@/components/ThemeSelector";
export type NavbarProps = {
    open: boolean;
    setOpen: (value: boolean) => void;
}

export default function Navbar({ open, setOpen }: NavbarProps) {

    return (
        <nav
            className="w-full gap-2 flex flex-row items-center justify-between px-4 py-3 fixed top-0 left-0 z-50 h-14"
            style={{
                backgroundColor: "var(--bg-primary)",
                borderBottom: "1px solid var(--bg-secondary)",
            }}
        >

            <div className="flex items-center">
                <button
                    className="p-1 rounded-md hover:bg-zinc-700 transition-all"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle sidebar"
                >
                    <i className="fa-solid fa-bars text-lg" />
                </button>
                <span
                    className="font-bold text-xl"
                    style={{ color: "var(--text-primary)" }}
                >
                    Spotify
                </span>
            </div>

            <div className="flex items-center gap-4">

                <div className="flex gap-2 sm:gap-5">
                    {["Home", "Search", "Library"].map((item, index) => (
                        <a
                            href=""
                            key={index}
                            className="text-sm transition-all hover:text-green-500"
                            style={{ color: "var(--text-secondary)" }}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
