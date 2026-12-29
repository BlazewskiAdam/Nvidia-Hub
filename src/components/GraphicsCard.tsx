const FAN_CENTERS = [170, 400]
const BLADE_ANGLES = Array.from({ length: 9 }, (_, index) => index * 40)

interface GraphicsCardProps {
  className?: string
}

/** Decorative drawing of a generic dual-fan card, not a specific product. */
export function GraphicsCard({ className }: GraphicsCardProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 300"
      aria-hidden="true"
      focusable="false"
    >
      {/* Mounting bracket and PCIe connector */}
      <path d="M8 12h20v264H8z" fill="#8b9992" />
      <path d="M90 250h190v28H90z" fill="#b08d3c" />
      <path d="M118 250h8v28h-8z" fill="#e9eeeb" />

      {/* Shroud */}
      <path d="M28 30h508l44 44v136l-44 44H28z" fill="#1c2a23" />
      <path d="M285 30l-34 224h34l34-224z" fill="#14532d" />

      {FAN_CENTERS.map((x) => (
        <g key={x} transform={`translate(${x} 142)`}>
          <circle r="98" fill="#0f1713" />
          {BLADE_ANGLES.map((angle) => (
            <path
              key={angle}
              d="M-10-22C-26-50-20-78 6-91C26-90 36-84 42-78C18-68 8-46 14-20z"
              fill="#4b5f55"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="28" fill="#1c2a23" />
          <circle r="12" fill="#3f9b5f" />
        </g>
      ))}
    </svg>
  )
}
