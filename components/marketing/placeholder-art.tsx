import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const palettes = {
  onyx: "from-[#1a1a1a] via-[#111111] to-[#0a0a0a]",
  gold: "from-[#3a3222] via-[#1c1810] to-[#0a0a0a]",
  ivory: "from-[#f2efe6] via-[#e9e3d3] to-[#dcd3ba]",
  espresso: "from-[#2b241c] via-[#1c1712] to-[#0a0a0a]",
} as const;

const iconTone = {
  onyx: "text-white/15",
  gold: "text-[#d4af37]/25",
  ivory: "text-black/10",
  espresso: "text-[#d4af37]/20",
} as const;

/**
 * Abstract gradient placeholder standing in for premium product photography.
 * Swap for a real Cloudinary <Image> once assets are shot — the aspect ratio
 * and rounding contract stays the same so it's a drop-in replacement.
 */
export function PlaceholderArt({
  palette = "onyx",
  icon: Icon,
  className,
  monogram,
}: {
  palette?: keyof typeof palettes;
  icon?: LucideIcon;
  className?: string;
  monogram?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br ring-1 ring-foreground/10",
        palettes[palette],
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0%, transparent 40%), radial-gradient(circle at 80% 70%, white 0%, transparent 45%)",
        }}
      />
      {Icon && <Icon className={cn("size-10", iconTone[palette])} strokeWidth={1} />}
      {monogram && (
        <span
          className={cn(
            "absolute bottom-4 start-4 font-heading text-lg tracking-widest",
            palette === "ivory" ? "text-black/20" : "text-white/20"
          )}
        >
          {monogram}
        </span>
      )}
    </div>
  );
}
