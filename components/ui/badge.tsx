import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-white/[0.06] text-white border-white/10",
  accent: "bg-[#b89dff]/10 text-[#d4b4ff] border-[#b89dff]/20",
  success: "bg-[#5eead4]/10 text-[#5eead4] border-[#5eead4]/20",
  warning: "bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20",
  danger: "bg-[#fb7185]/10 text-[#fb7185] border-[#fb7185]/20",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
