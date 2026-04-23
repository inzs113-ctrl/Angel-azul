interface Props {
  dayOfCycle: number;
  cycleLength: number;
  ringColor: string;
  centerLabel: string;
  centerSub: string;
  emoji: string;
}

export default function CycleRing({ dayOfCycle, cycleLength, ringColor, centerLabel, centerSub, emoji }: Props) {
  const r = 70;
  const cx = 100;
  const cy = 100;
  const circumference = 2 * Math.PI * r;
  const progress = Math.min((dayOfCycle / cycleLength), 1);
  const dashOffset = circumference * (1 - progress);

  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e5e7eb" strokeWidth="14" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={ringColor}
        strokeWidth="14"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
      <text x={cx} y={cy - 18} textAnchor="middle" fontSize="28" dominantBaseline="middle">
        {emoji}
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="15" fontWeight="600" fill="#1f2937">
        {centerLabel}
      </text>
      <text x={cx} y={cy + 28} textAnchor="middle" fontSize="11" fill="#6b7280">
        {centerSub}
      </text>
    </svg>
  );
}
