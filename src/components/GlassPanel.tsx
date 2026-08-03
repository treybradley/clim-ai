import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
};

export function GlassPanel({ children, className = "", as: Tag = "div" }: GlassPanelProps) {
  return (
    <Tag
      className={`rounded-[13px] border border-white/70 bg-white/60 shadow-[0_18px_48px_rgba(39,73,97,0.1)] backdrop-blur-md ${className}`}
    >
      {children}
    </Tag>
  );
}
