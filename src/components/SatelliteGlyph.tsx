export default function SatelliteGlyph({
  color,
  size = 26,
}: {
  color: string
  size?: number
}) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 40 25" fill="none">
      <rect x="16" y="8" width="8" height="9" rx="1.4" fill="#cbd5e1" stroke={color} strokeWidth="1" />
      <rect x="2" y="9" width="12" height="7" rx="1" fill="#1e3a5f" stroke={color} strokeWidth="0.9" />
      <rect x="26" y="9" width="12" height="7" rx="1" fill="#1e3a5f" stroke={color} strokeWidth="0.9" />
      <path d="M8 9v7M26 9v7M32 9v7" stroke={color} strokeWidth="0.6" opacity="0.8" />
      <path d="M20 8V4" stroke={color} strokeWidth="1" />
      <circle cx="20" cy="3" r="1.6" fill={color} />
    </svg>
  )
}
