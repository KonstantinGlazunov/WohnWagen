import Link from "next/link";
import { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

const styles: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-white text-neutral-950 hover:bg-white/90 shadow-[0_18px_70px_rgba(0,0,0,0.55)]",
  secondary:
    "bg-white/10 text-white hover:bg-white/15 border border-white/15",
  ghost: "text-white/70 hover:text-white"
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <Link
      {...props}
      className={[
        "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition duration-200 active:translate-y-[1px]",
        styles[variant],
        className
      ].join(" ")}
    />
  );
}
