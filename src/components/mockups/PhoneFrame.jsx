export default function PhoneFrame({
  variant = "hifi",
  label = "Mobile app screen",
  children,
  className = "",
}) {
  const isWireframe = variant === "wireframe";
  const frame = isWireframe
    ? "border-slate-500 bg-slate-800 shadow-[0_24px_70px_rgba(0,0,0,.4)]"
    : "border-slate-950 bg-[#0F172A] shadow-[0_24px_70px_rgba(15,23,42,.22)]";

  return (
    <div
      className={`phone-frame relative mx-auto w-full max-w-[300px] rounded-[2.8rem] border-[8px] p-[3px] ${frame} ${className}`}
      role="group"
      aria-label={`${label} phone frame`}
      data-variant={variant}
    >
      <div className="relative aspect-[9/18] overflow-hidden rounded-[2.25rem] bg-white">
        <div
          className={`absolute left-1/2 top-0 z-20 h-5 w-28 -translate-x-1/2 rounded-b-xl ${
            isWireframe ? "bg-slate-800" : "bg-[#0F172A]"
          }`}
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center justify-between px-5 pt-1 text-[10px] font-semibold text-slate-700">
          <span>9:41</span>
          <svg
            viewBox="0 0 42 14"
            className="h-3.5 w-10"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M2 5.2c3.4-3.3 8.9-3.3 12.3 0M4.6 8c2-2 5.1-2 7.1 0M7 10.6c.7-.7 1.8-.7 2.5 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
            <rect x="20" y="3" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <rect x="22" y="5" width="11" height="4" rx="1" fill="currentColor" />
            <path d="M38.5 5.5v3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="h-full overflow-y-auto overscroll-contain pt-8">
          {children}
        </div>
      </div>
    </div>
  );
}
