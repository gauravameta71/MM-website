import Link from "./TransitionLink";
export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Moryn Network home"
    >
      <svg className="brand-artwork" viewBox="0 0 732 252" width="732" height="252" aria-hidden="true">
        <defs>
          <filter id={`wordmark-ink-${footer ? "footer" : "header"}`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.2126 -.7152 -.0722 0 1" />
            <feComponentTransfer><feFuncA type="gamma" amplitude="1" exponent="2" offset="0" /></feComponentTransfer>
          </filter>
        </defs>
        <image href="/moryn-wordmark.png" width="732" height="252" filter={`url(#wordmark-ink-${footer ? "footer" : "header"})`} />
      </svg>
    </Link>
  );
}
