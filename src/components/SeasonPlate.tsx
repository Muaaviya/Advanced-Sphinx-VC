const SeasonPlate = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 720 380"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="sky-hatch"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="1"
            x2="10"
            y2="1"
            stroke="#7d968f"
            strokeWidth="0.7"
            opacity="0.28"
          />
        </pattern>
        <pattern
          id="sea-hatch"
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-18)"
        >
          <line
            x1="0"
            y1="1"
            x2="9"
            y2="1"
            stroke="#5f7c77"
            strokeWidth="0.8"
            opacity="0.28"
          />
        </pattern>
        <pattern
          id="cliff-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(36)"
        >
          <line
            x1="0"
            y1="1"
            x2="6"
            y2="1"
            stroke="#6f5c3e"
            strokeWidth="0.7"
            opacity="0.45"
          />
        </pattern>
        <pattern
          id="far-cliff-hatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28)"
        >
          <line
            x1="0"
            y1="1"
            x2="8"
            y2="1"
            stroke="#6f5c3e"
            strokeWidth="0.6"
            opacity="0.3"
          />
        </pattern>
        <clipPath id="left-cliff">
          <path d="M0 102 L92 74 L151 96 L211 66 L282 92 L340 78 L340 380 L0 380 Z" />
        </clipPath>
        <clipPath id="right-cliff">
          <path d="M720 118 L653 88 L597 108 L542 80 L474 104 L420 92 L420 380 L720 380 Z" />
        </clipPath>
      </defs>

      <rect width="720" height="380" fill="#c9d8d4" />
      <rect width="720" height="230" fill="url(#sky-hatch)" />

      <circle cx="570" cy="86" r="46" fill="#e8c9a0" />
      <circle
        cx="570"
        cy="86"
        r="55"
        fill="none"
        stroke="#d3a878"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <circle
        cx="570"
        cy="86"
        r="64"
        fill="none"
        stroke="#d3a878"
        strokeWidth="0.5"
        opacity="0.45"
      />

      <path
        d="M320 232 C344 218 372 214 398 222 C420 229 443 227 464 234 L464 242 L320 242 Z"
        fill="#a9beb6"
        opacity="0.8"
      />

      <path
        d="M0 236 C96 224 158 230 238 242 C330 256 392 250 470 238 C556 224 630 230 720 242 L720 380 L0 380 Z"
        fill="#b8cdc7"
      />
      <rect x="0" y="236" width="720" height="144" fill="url(#sea-hatch)" />

      <g
        fill="none"
        stroke="#5f7c77"
        strokeWidth="0.8"
        opacity="0.42"
        strokeLinecap="round"
      >
        <path d="M346 258 C358 255 372 260 384 257" />
        <path d="M392 274 C404 271 416 276 428 273" />
        <path d="M348 294 C361 291 374 296 387 293" />
        <path d="M396 314 C410 311 422 316 434 313" />
        <path d="M352 336 C365 333 379 338 393 335" />
        <path d="M401 354 C415 351 428 356 440 353" />
      </g>

      <g>
        <path
          d="M360 302 Q379 309 398 302 L392 312 Q379 316 367 311 Z"
          fill="#7a1724"
          stroke="#4b3b26"
          strokeWidth="0.7"
        />
        <path d="M379 270 L379 302" stroke="#4b3b26" strokeWidth="1" />
        <path
          d="M379 272 L379 298 L359 298 Z"
          fill="#f3ead6"
          stroke="#4b3b26"
          strokeWidth="0.6"
        />
        <path
          d="M382 276 L382 298 L399 298 Z"
          fill="#d9c9a8"
          stroke="#4b3b26"
          strokeWidth="0.5"
        />
      </g>

      <g clipPath="url(#left-cliff)">
        <path
          d="M0 102 L92 74 L151 96 L211 66 L282 92 L340 78 L340 380 L0 380 Z"
          fill="#d9c9a8"
        />
        <rect width="340" height="380" fill="url(#cliff-hatch)" />
      </g>
      <path
        d="M0 102 L92 74 L151 96 L211 66 L282 92 L340 78"
        fill="none"
        stroke="#5c4a30"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <path
        d="M0 128 L86 106 L150 124 L214 96 L276 116 L340 104"
        fill="none"
        stroke="#5c4a30"
        strokeWidth="0.7"
        opacity="0.45"
      />
      <path
        d="M0 156 L80 138 L146 154 L220 128 L286 148 L340 138"
        fill="none"
        stroke="#5c4a30"
        strokeWidth="0.6"
        opacity="0.3"
      />

      <g clipPath="url(#right-cliff)">
        <path
          d="M720 118 L653 88 L597 108 L542 80 L474 104 L420 92 L420 380 L720 380 Z"
          fill="#c7b58f"
        />
        <rect x="420" width="300" height="380" fill="url(#far-cliff-hatch)" />
      </g>
      <path
        d="M720 118 L653 88 L597 108 L542 80 L474 104 L420 92"
        fill="none"
        stroke="#5c4a30"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path
        d="M720 144 L650 116 L594 134 L540 108 L476 130 L420 118"
        fill="none"
        stroke="#5c4a30"
        strokeWidth="0.6"
        opacity="0.35"
      />

      <g fill="#52654f" stroke="#3e4c3c" strokeWidth="0.7">
        <path d="M636 94 C630 82 634 64 640 50 C646 64 650 82 644 94 Z" />
        <path d="M660 100 C654 88 658 70 664 58 C670 70 674 88 668 100 Z" />
        <path d="M684 106 C679 96 682 82 688 72 C694 82 697 96 692 106 Z" />
      </g>

      <g stroke="#4b3b26" strokeWidth="0.8" opacity="0.55">
        <path d="M92 194 H244" />
        <path d="M102 204 H232" />
        <path d="M116 214 H216" />
        <path d="M108 194 V214" />
        <path d="M148 194 V214" />
        <path d="M190 194 V214" />
        <path d="M232 194 V214" />
        <path d="M138 180 V194" />
        <path d="M202 180 V194" />
      </g>

      <path
        d="M318 70 C334 60 350 62 366 74"
        fill="none"
        stroke="#4f645f"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <path
        d="M348 48 C360 42 372 44 382 52"
        fill="none"
        stroke="#4f645f"
        strokeWidth="0.8"
        opacity="0.4"
      />

      <rect
        x="0.5"
        y="0.5"
        width="719"
        height="379"
        fill="none"
        stroke="#14110f"
        strokeWidth="1"
        opacity="0.35"
      />
    </svg>
  );
};

export default SeasonPlate;
