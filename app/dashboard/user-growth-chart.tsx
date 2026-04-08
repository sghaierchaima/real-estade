const labels = ["Jan 15", "Jan 22", "Jan 29", "Feb 05", "Feb 12", "Feb 19"];

export default function UserGrowthChart() {
  return (
    <div className="rounded-[28px] border border-[#E9EDF3] bg-white p-7 shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0F2340]">
            User Growth
          </h3>
          <p className="mt-1 text-[15px] text-gray-500">
            Total users vs qualified buyers
          </p>
        </div>

        <button className="rounded-2xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-[15px] font-medium text-[#1B365D] transition hover:bg-[#F8FAFC]">
          Last 30 Days
        </button>
      </div>

      <div className="relative h-[340px] w-full rounded-2xl bg-white">
        <svg viewBox="0 0 700 260" className="h-full w-full">
          {[40, 90, 140, 190, 240].map((y) => (
            <line
              key={y}
              x1="60"
              x2="660"
              y1={y}
              y2={y}
              stroke="#E8EDF3"
              strokeDasharray="4 4"
            />
          ))}

          <polyline
            fill="none"
            stroke="#1B365D"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="60,180 180,160 300,140 420,120 540,100 660,82"
          />

          {[
            [60, 180],
            [180, 160],
            [300, 140],
            [420, 120],
            [540, 100],
            [660, 82],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              fill="#1B365D"
            />
          ))}

          {labels.map((label, i) => (
            <text
              key={label}
              x={60 + i * 120}
              y="245"
              textAnchor="middle"
              fontSize="14"
              fill="#98A2B3"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}