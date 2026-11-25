import Link from "next/link";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" aria-label="ReportAR, ir al inicio" className={`inline-flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.055em] ${inverse ? "text-white" : "text-[#173735]"}`}>
      <svg aria-hidden="true" viewBox="0 0 1024 1024" className="h-9 w-9 shrink-0">
        <clipPath id="brand-tile"><rect width="1024" height="1024" rx="232"/></clipPath>
        <g clipPath="url(#brand-tile)">
          <rect width="1024" height="1024" fill="#225252"/>
          <path d="M404,0h216v1024h-216zM0,404h1024v216h-1024z" fill="#EDF2EB"/>
          <path d="M512,750L367,522.4A172,172 0 1 1 657,522.4Z" fill="#D84D2C"/>
          <circle cx="512" cy="430" r="110" fill="#225252"/>
          <path d="M454,434l44,44l82,-94" fill="none" stroke="#EDF2EB" strokeWidth="32" strokeLinecap="square"/>
        </g>
      </svg>
      <span>Report<span className={inverse ? "text-[#F39A7E]" : "text-[#116D63]"}>AR</span></span>
    </Link>
  );
}
