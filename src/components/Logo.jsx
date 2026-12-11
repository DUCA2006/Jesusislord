export default function Logo({ size = 40, showWordmark = false, showTagline = false, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="doMeSmallThing logo mark"
      >
        <circle cx="256" cy="280" r="100" fill="#05E177" />
        <rect x="256" y="180" width="100" height="100" fill="#F7F7F2" />
        <rect x="306" y="128" width="50" height="52" fill="#05E177" />
        <path
          d="M256 335 L208 288 C190 270 205 240 230 245 C243 248 252 258 256 265 C260 258 269 248 282 245 C307 240 322 270 304 288 Z"
          fill="#0E100F"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span className="text-xl font-bold tracking-tight text-paper">doMeSmallThing</span>
          {showTagline && (
            <span className="text-xs text-muted">Small Support. Big Impact.</span>
          )}
        </div>
      )}
    </div>
  );
}
