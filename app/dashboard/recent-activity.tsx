import { CheckCircle2, Clock3 } from "lucide-react";

const activities = [
  {
    name: "Michael Johnson",
    action: "Registered via Mortgage Calculator",
    time: "5 min ago",
    color: "bg-red-50 text-red-500",
    icon: Clock3,
  },
  {
    name: "Lisa Anderson",
    action: "Matched with Sofia Martinez (Broker)",
    time: "23 min ago",
    color: "bg-green-50 text-green-500",
    icon: CheckCircle2,
  },
  {
    name: "Robert Taylor",
    action: "Used Affordability Calculator",
    time: "1 hour ago",
    color: "bg-blue-50 text-blue-500",
    icon: Clock3,
  },
  {
    name: "Sophie Martin",
    action: "Upgraded to Insider Tier",
    time: "2 hours ago",
    color: "bg-green-50 text-green-500",
    icon: CheckCircle2,
  },
];

export default function RecentActivity() {
  return (
    <div className="rounded-[28px] border border-[#E9EDF3] bg-white p-7 shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
      <h3 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        Recent Activity
      </h3>

      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.name}
              className="flex items-start justify-between gap-4 border-b border-[#F1F4F8] pb-4 last:border-b-0"
            >
              <div className="flex gap-4">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${activity.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-[17px] font-semibold text-[#0F2340]">
                    {activity.name}
                  </p>
                  <p className="text-[15px] leading-6 text-gray-600">
                    {activity.action}
                  </p>
                </div>
              </div>

              <span className="whitespace-nowrap text-[14px] text-gray-500">
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}