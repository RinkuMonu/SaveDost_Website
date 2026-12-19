export default function MatmFeatureImage({ className = "" }) {
  return (
    <svg
      aria-label="Micro ATM and digital banking illustration"
      role="img"
      viewBox="0 0 520 420"
      className={`h-auto w-full ${className}`}
    >
      <defs>
        <linearGradient id="matm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#eaf7fa" />
          <stop offset="1" stopColor="#d9eef4" />
        </linearGradient>
      </defs>
      <rect x="30" y="20" width="460" height="380" rx="40" fill="url(#matm-bg)" />
      <rect
        x="155"
        y="75"
        width="210"
        height="280"
        rx="28"
        fill="#fff"
        stroke="#0C3D4C"
        strokeWidth="8"
      />
      <rect
        x="183"
        y="108"
        width="154"
        height="92"
        rx="12"
        fill="#e8f4f7"
        stroke="#90bcc8"
        strokeWidth="4"
      />
      <circle cx="260" cy="154" r="22" fill="#026381" />
      <path d="M260 139v30M245 154h30" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={191 + col * 46}
            y={225 + row * 22}
            width="34"
            height="14"
            rx="5"
            fill={row === 5 ? "#00a8e8" : "#cde4ea"}
          />
        ))
      )}
      <rect x="230" y="356" width="60" height="20" rx="10" fill="#026381" />
      <circle cx="105" cy="145" r="48" fill="#fff" stroke="#d8e8ec" strokeWidth="6" />
      <path d="M82 153h46M105 130v46" stroke="#00a8e8" strokeWidth="8" strokeLinecap="round" />
      <circle cx="420" cy="195" r="38" fill="#fff" stroke="#d8e8ec" strokeWidth="6" />
      <path
        d="M401 195l13 13 25-29"
        fill="none"
        stroke="#82c950"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
