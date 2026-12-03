import Link from "next/link";
export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Moryn Network home"
    >
      <span className="wordmark-name">
        Moryn<span className="brand-sub">Network</span>
      </span>
    </Link>
  );
}
