export default function CoinLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Coin shadow */}
      <ellipse cx="50" cy="90" rx="35" ry="5" fill="rgba(0,0,0,0.2)" />

      {/* Coin body - gradient gold */}
      <circle cx="50" cy="50" r="45" fill="url(#coinGradient)" />

      {/* Inner circle */}
      <circle cx="50" cy="50" r="38" fill="none" stroke="#D97706" strokeWidth="2" />

      {/* Shine effect */}
      <path
        d="M 30 25 Q 50 30, 70 25"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Letter R in the center */}
      <text
        x="50"
        y="62"
        fontSize="48"
        fontWeight="bold"
        fill="#92400E"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
      >
        R
      </text>

      {/* Gradient definition */}
      <defs>
        <linearGradient id="coinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}
