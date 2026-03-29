import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type ToolCardProps = {
  title: string;
  description: string;
  features: string[];
  href: string;
  icon: ReactNode;
  iconBg: string;
};

export default function ToolCard({
  title,
  description,
  features,
  href,
  icon,
  iconBg,
}: ToolCardProps) {
  return (
    <div className="rounded-[20px] border border-[#e5e7eb] bg-white px-[22px] py-[20px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(8,26,51,0.10)]">
      <div
        className="mb-[24px] flex h-[48px] w-[48px] items-center justify-center rounded-[14px] text-white"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      <h3 className="mb-[22px] text-[20px] font-semibold text-[#0f2340]">
        {title}
      </h3>

      <p className="mb-[24px] text-[15px] leading-[1.65] text-[#5f6c80]">
        {description}
      </p>

      <div className="mb-[26px] space-y-[9px]">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 text-[14.5px] text-[#374151]"
          >
            <CheckCircle2 size={18} className="text-[#2e7d32]" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <Link
        href={href}
        className="inline-flex items-center gap-2 text-[15px] font-medium text-[#1b365d] transition-all duration-300 hover:gap-3"
      >
        Try it free <ArrowRight size={18} />
      </Link>
    </div>
  );
}