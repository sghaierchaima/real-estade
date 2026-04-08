"use client";

import type { ElementType } from "react";
import {
  Search,
  Plus,
  FileText,
  Eye,
  Pencil,
  Trash2,
  Filter,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Articles",
    value: "127",
    subtitle: "+8 this month",
  },
  {
    title: "Published",
    value: "104",
    subtitle: "82% publish rate",
  },
  {
    title: "Pending Review",
    value: "15",
    subtitle: "Awaiting approval",
  },
  {
    title: "Avg. Views",
    value: "2.4K",
    subtitle: "+18% this month",
  },
];

const articles = [
  {
    title: "Complete Guide to Portuguese Golden Visa 2024",
    updatedAt: "Updated 2024-02-18",
    category: "Immigration",
    author: "Admin Team",
    status: "Published",
    views: "5 847",
    date: "2024-02-15",
  },
  {
    title: "Top 10 Neighborhoods in Lisbon for Foreign Buyers",
    updatedAt: "Updated 2024-02-10",
    category: "Neighborhood Guide",
    author: "Content Team",
    status: "Published",
    views: "4 521",
    date: "2024-02-10",
  },
  {
    title: "Understanding Property Taxes in Portugal: IMT, IMI, and More",
    updatedAt: "Updated 2024-02-12",
    category: "Tax & Legal",
    author: "Admin Team",
    status: "Published",
    views: "3 892",
    date: "2024-02-08",
  },
  {
    title: "How to Get a Portuguese Mortgage as a Non-Resident",
    updatedAt: "Updated 2024-02-18",
    category: "Finance",
    author: "Content Team",
    status: "Pending",
    views: "—",
    date: "Not published",
  },
  {
    title: "Porto vs Lisbon: Where Should You Buy Property?",
    updatedAt: "Updated 2024-02-17",
    category: "Market Analysis",
    author: "Admin Team",
    status: "Draft",
    views: "—",
    date: "Not published",
  },
  {
    title: "Step-by-Step Guide to Buying Property in Portugal",
    updatedAt: "Updated 2024-02-16",
    category: "Buyer Guide",
    author: "Content Team",
    status: "Pending",
    views: "—",
    date: "Not published",
  },
];

const bottomCards = [
  {
    title: "Pending Review",
    description: "15 articles are waiting for your approval",
    buttonText: "Review Now",
    icon: Clock3,
    iconWrapClass: "bg-[#FEF1E7]",
    iconClass: "text-[#F97316]",
  },
  {
    title: "Draft Articles",
    description: "8 drafts ready for final review",
    buttonText: "View Drafts",
    icon: FileText,
    iconWrapClass: "bg-[#EEF3FF]",
    iconClass: "text-[#2563EB]",
  },
  {
    title: "Top Performing",
    description: "View your most popular content",
    buttonText: "See Analytics",
    icon: TrendingUp,
    iconWrapClass: "bg-[#EDF9F0]",
    iconClass: "text-[#16A34A]",
  },
];

function StatCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-8 py-7 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
      <p className="text-[16px] text-[#475467]">{title}</p>

      <div className="mt-10 text-[34px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
        {value}
      </div>

      <p className="mt-10 text-[15px] text-[#667085]">{subtitle}</p>
    </div>
  );
}

function SectionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_2px_10px_rgba(16,24,40,0.03)] ${className}`}
    >
      {children}
    </div>
  );
}

function ArticleIcon() {
  return (
    <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[16px] bg-[linear-gradient(135deg,#203A63_0%,#C9A227_100%)] shadow-[0_6px_14px_rgba(27,54,93,0.15)]">
      <FileText className="h-[21px] w-[21px] text-white" strokeWidth={2} />
    </div>
  );
}

function CategoryBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex h-[30px] items-center rounded-full bg-[#DBEAFE] px-4 text-[13px] font-medium text-[#1D4ED8]">
      {text}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Published") {
    return (
      <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-[#DCFCE7] px-4 text-[13px] font-medium text-[#16A34A]">
        <CheckCircle2 className="h-[14px] w-[14px]" />
        Published
      </span>
    );
  }

  if (status === "Pending") {
    return (
      <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-[#FFEDD5] px-4 text-[13px] font-medium text-[#EA580C]">
        <Clock3 className="h-[14px] w-[14px]" />
        Pending
      </span>
    );
  }

  return (
    <span className="inline-flex h-[30px] items-center gap-2 rounded-full bg-[#F2F4F7] px-4 text-[13px] font-medium text-[#344054]">
      <Pencil className="h-[14px] w-[14px]" />
      Draft
    </span>
  );
}

function ActionCard({
  title,
  description,
  buttonText,
  icon: Icon,
  iconWrapClass,
  iconClass,
}: {
  title: string;
  description: string;
  buttonText: string;
  icon: ElementType;
  iconWrapClass: string;
  iconClass: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-8 py-8 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
      <div
        className={`flex h-[54px] w-[54px] items-center justify-center rounded-[17px] ${iconWrapClass}`}
      >
        <Icon className={`h-[20px] w-[20px] ${iconClass}`} strokeWidth={2} />
      </div>

      <h3 className="mt-14 text-[19px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        {title}
      </h3>

      <p className="mt-10 text-[15px] text-[#667085]">{description}</p>

      <button className="mt-14 inline-flex h-[44px] w-full items-center justify-center rounded-[14px] border border-[#D0D5DD] bg-white text-[15px] font-medium text-[#0F2340] transition-all duration-200 hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-white">
        {buttonText}
      </button>
    </div>
  );
}

export default function ContentPage() {
  return (
    <div className="space-y-8 pr-3 xl:pr-4">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0F2340]">
            Content Management
          </h1>
          <p className="mt-3 text-[18px] text-[#667085]">
            Manage articles, guides, and educational content
          </p>
        </div>

        <button className="inline-flex h-[48px] items-center gap-3 self-start rounded-[16px] bg-[#1E3C6C] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(30,60,108,0.14)] transition hover:bg-[#17345f]">
          <Plus className="h-[17px] w-[17px]" />
          New Article
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            subtitle={item.subtitle}
          />
        ))}
      </div>

      <SectionCard>
        <div className="border-b border-[#EAECF0] px-8 py-7">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#98A2B3]" />
              <input
                type="text"
                placeholder="Search articles..."
                className="h-[48px] w-full rounded-[15px] border border-[#D0D5DD] bg-white pl-14 pr-4 text-[15px] text-[#0F2340] outline-none placeholder:text-[#98A2B3]"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="inline-flex h-[48px] items-center gap-3 rounded-[15px] border border-[#D0D5DD] bg-white px-5 text-[15px] font-medium text-[#0F2340] transition hover:bg-[#F8FAFC]">
                <Filter className="h-[17px] w-[17px]" />
                Filters
              </button>

              <button className="inline-flex h-[48px] items-center rounded-[15px] border border-[#D0D5DD] bg-white px-5 text-[15px] font-medium text-[#0F2340] transition hover:bg-[#F8FAFC]">
                Export
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[1120px]">
            <div className="grid grid-cols-[3fr_1.55fr_1.15fr_1.2fr_0.9fr_1.15fr_0.8fr] items-center bg-[#F9FAFB] px-8 py-5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#475467]">
              <div>Article</div>
              <div>Category</div>
              <div>Author</div>
              <div>Status</div>
              <div>Views</div>
              <div>Date</div>
              <div className="text-right">Actions</div>
            </div>

            {articles.map((article, index) => (
              <div
                key={`${article.title}-${index}`}
                className="grid grid-cols-[3fr_1.55fr_1.15fr_1.2fr_0.9fr_1.15fr_0.8fr] items-center border-t border-[#EAECF0] px-8 py-6"
              >
                <div className="flex min-w-0 items-center gap-4 pr-5">
                  <ArticleIcon />

                  <div className="min-w-0">
                    <p className="max-w-[330px] text-[17px] font-medium leading-[1.35] tracking-[-0.02em] text-[#0F2340]">
                      {article.title}
                    </p>
                    <p className="mt-2 text-[15px] text-[#667085]">
                      {article.updatedAt}
                    </p>
                  </div>
                </div>

                <div>
                  <CategoryBadge text={article.category} />
                </div>

                <div className="text-[15px] text-[#344054]">{article.author}</div>

                <div>
                  <StatusBadge status={article.status} />
                </div>

                <div className="text-[16px] font-medium text-[#0F2340]">
                  {article.status === "Published" ? (
                    <span className="inline-flex items-center gap-2">
                      <TrendingUp className="h-[14px] w-[14px] text-[#16A34A]" />
                      {article.views}
                    </span>
                  ) : (
                    <span className="text-[#98A2B3]">—</span>
                  )}
                </div>

                <div className="text-[15px] text-[#344054]">{article.date}</div>

                <div className="flex items-center justify-end gap-4">
                  <button className="text-[#1D3557] transition hover:opacity-80">
                    <Eye className="h-[18px] w-[18px]" strokeWidth={2.1} />
                  </button>
                  <button className="text-[#1D3557] transition hover:opacity-80">
                    <Pencil className="h-[18px] w-[18px]" strokeWidth={2.1} />
                  </button>
                  <button className="text-[#FF2D2D] transition hover:opacity-80">
                    <Trash2 className="h-[18px] w-[18px]" strokeWidth={2.1} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-3">
        {bottomCards.map((card) => (
          <ActionCard key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}