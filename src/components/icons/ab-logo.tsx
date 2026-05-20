import Image from "next/image";

export function ABMark({
  size = 28,
  variant = "tile",
}: {
  size?: number;
  variant?: "ink" | "cream" | "tile";
}) {
  const src =
    variant === "tile"
      ? "/logo/autobail-mark-tile.svg"
      : variant === "cream"
        ? "/logo/autobail-mark-cream.svg"
        : "/logo/autobail-mark-ink.svg";

  return (
    <Image
      src={src}
      alt="AutoBail"
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}

/**
 * Lockup complet : mark tile + "AutoBail" en DM Sans bold.
 * variant="light" → texte encre (défaut)
 * variant="dark"  → texte crème (sur fond sombre)
 */
export function ABSidebarLogo({
  variant = "light",
  size = 28,
  style,
}: {
  variant?: "light" | "dark";
  size?: number;
  style?: React.CSSProperties;
}) {
  const textColor = variant === "dark" ? "var(--ab-cream)" : "var(--ab-ink)";
  const fontSize = Math.round(size * 0.65);

  return (
    <div className="flex items-center gap-2.5" style={style}>
      <ABMark size={size} variant="tile" />
      <span
        style={{
          fontSize,
          fontWeight: 700,
          color: textColor,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      >
        AutoBail
      </span>
    </div>
  );
}
