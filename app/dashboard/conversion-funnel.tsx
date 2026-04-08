const funnelData = [
  { label: "Visitors", value: "12847", percent: "100%", width: "100%", color: "bg-blue-500" },
  { label: "Tool Users", value: "5234", percent: "41%", width: "41%", color: "bg-blue-500" },
  { label: "Registered", value: "2547", percent: "20%", width: "20%", color: "bg-purple-500" },
  { label: "Active", value: "1823", percent: "14%", width: "14%", color: "bg-green-500" },
  { label: "Matched", value: "89", percent: "0.7%", width: "1%", color: "bg-orange-500" },
];

export default function ConversionFunnel() {
  return (
    <div className="rounded-[28px] border border-[#E9EDF3] bg-white p-7 shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        Conversion Funnel
      </h3>
      <p className="mt-1 text-[15px] text-gray-500">
        User journey from visitor to match
      </p>

      <div className="mt-10 space-y-6">
        {funnelData.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[17px] font-medium text-[#0F2340]">
                {item.label}
              </span>

              <div className="flex items-center gap-6">
                <span className="text-[17px] font-semibold text-[#0F2340]">
                  {item.value}
                </span>
                <span className="w-12 text-right text-[15px] text-gray-500">
                  {item.percent}
                </span>
              </div>
            </div>

            <div className="h-3 w-full rounded-full bg-[#EEF2F6]">
              <div
                className={`h-3 rounded-full ${item.color}`}
                style={{ width: item.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}