type ButtonProps = {
    label: string;
    variant?: "primary" | "secondary" | "ghost";
    onClick?: () => void;
};

export default function Button({ label, variant = "primary", onClick }: ButtonProps) {
    const base = "px-6 py-2 rounded-full font-medium transition-all duration-200";

    const variants = {
        primary: "bg-green-500 text-black hover:bg-green-400",
        secondary: "bg-zinc-800 text-white hover:bg-zinc-700",
        ghost: "border border-zinc-600 text-white hover:border-white",
    };

    return (
        <button className={`${base} ${variants[variant]}`} style={variant === "ghost" ? {color: "var(--text-primary)"}: undefined} onClick={onClick}>
            {label}
        </button>
    );
}