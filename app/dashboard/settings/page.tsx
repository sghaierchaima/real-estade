"use client";

import { useState, type ElementType } from "react";
import {
  User,
  Bell,
  Shield,
  Users,
  CreditCard,
  Globe,
  CheckCircle2,
  AlertCircle,
  Mail,
  Lock,
  UserPlus,
} from "lucide-react";

type TabKey =
  | "Profile"
  | "Notifications"
  | "Security"
  | "Team"
  | "Billing"
  | "Integrations";

const settingsTabs: { label: TabKey; icon: ElementType }[] = [
  { label: "Profile", icon: User },
  { label: "Notifications", icon: Bell },
  { label: "Security", icon: Shield },
  { label: "Team", icon: Users },
  { label: "Billing", icon: CreditCard },
  { label: "Integrations", icon: Globe },
];

function SettingsNavItem({
  label,
  icon: Icon,
  active = false,
  onClick,
}: {
  label: string;
  icon: ElementType;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[52px] w-full items-center gap-4 rounded-[16px] px-4 text-left transition-all duration-150 ${
        active
          ? "bg-[#1E3C6C] text-white shadow-[0_8px_18px_rgba(30,60,108,0.14)]"
          : "text-[#344054] hover:bg-[#F8FAFC]"
      }`}
    >
      <Icon className="h-[20px] w-[20px] shrink-0" strokeWidth={2} />
      <span className="text-[15px] font-medium">{label}</span>
    </button>
  );
}

function Field({
  label,
  value,
  disabled = false,
  type = "text",
  className = "",
}: {
  label: string;
  value: string;
  disabled?: boolean;
  type?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-3 block text-[15px] font-medium text-[#344054]">
        {label}
      </label>
      <input
        type={type}
        defaultValue={value}
        disabled={disabled}
        className={`h-[50px] w-full rounded-[14px] border border-[#D0D5DD] px-4 text-[15px] outline-none ${
          disabled
            ? "bg-[#F9FAFB] text-[#98A2B3]"
            : "bg-white text-[#0F2340]"
        }`}
      />
    </div>
  );
}

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-[#E5E7EB] bg-white px-8 py-8 shadow-[0_2px_10px_rgba(16,24,40,0.03)] ${className}`}
    >
      {children}
    </div>
  );
}

function TinyBadge({
  text,
  variant = "gray",
}: {
  text: string;
  variant?: "gray" | "green" | "blue";
}) {
  const styles =
    variant === "green"
      ? "bg-[#DCFCE7] text-[#16A34A]"
      : variant === "blue"
      ? "bg-[#DBEAFE] text-[#1D4ED8]"
      : "bg-[#F2F4F7] text-[#344054]";

  return (
    <span
      className={`inline-flex h-[28px] items-center rounded-full px-3 text-[14px] font-medium ${styles}`}
    >
      {text}
    </span>
  );
}

function SecondaryButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`inline-flex h-[44px] items-center justify-center rounded-[14px] border border-[#D0D5DD] bg-white px-5 text-[15px] font-medium text-[#0F2340] transition hover:bg-[#F8FAFC] ${className}`}
    >
      {children}
    </button>
  );
}

function PrimaryButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`inline-flex h-[44px] items-center justify-center rounded-[14px] bg-[#1E3C6C] px-6 text-[15px] font-semibold text-white shadow-[0_8px_18px_rgba(30,60,108,0.14)] transition hover:bg-[#17345F] ${className}`}
    >
      {children}
    </button>
  );
}

function RowDivider() {
  return <div className="my-8 border-t border-[#EAECF0]" />;
}

function ProfileContent() {
  return (
    <Panel>
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        Profile Information
      </h2>

      <div className="mt-16 flex flex-wrap items-center gap-6">
        <div className="flex h-[98px] w-[98px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#4D617A_0%,#C9A227_100%)] text-[29px] font-semibold text-white shadow-[0_8px_20px_rgba(16,24,40,0.10)]">
          A
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <SecondaryButton>Change Photo</SecondaryButton>

          <button
            type="button"
            className="text-[15px] font-medium text-[#FF2D2D] transition hover:opacity-80"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <Field label="First Name" value="Admin" />
        <Field label="Last Name" value="User" />
      </div>

      <div className="mt-8">
        <Field label="Email Address" value="admin@realestatelisbon.com" />
      </div>

      <div className="mt-8">
        <Field label="Role" value="Platform Administrator" disabled />
      </div>

      <div className="mt-14 border-t border-[#EAECF0] pt-8">
        <div className="flex items-center justify-end gap-4">
          <SecondaryButton>Cancel</SecondaryButton>
          <PrimaryButton>Save Changes</PrimaryButton>
        </div>
      </div>
    </Panel>
  );
}

function NotificationsContent() {
  const rows = [
    {
      title: "New User Registrations",
      desc: "Get notified when new users sign up",
      icon: Bell,
      enabled: true,
    },
    {
      title: "Hot Leads",
      desc: "Receive alerts for high-quality leads",
      icon: AlertCircle,
      enabled: true,
    },
    {
      title: "Successful Matches",
      desc: "Get notified when matches are successful",
      icon: CheckCircle2,
      enabled: true,
    },
    {
      title: "Weekly Reports",
      desc: "Receive weekly performance summaries",
      icon: Mail,
      enabled: false,
    },
  ];

  return (
    <Panel>
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        Notification Preferences
      </h2>

      <div className="mt-12">
        {rows.map((row, index) => {
          const Icon = row.icon;

          return (
            <div key={row.title}>
              <div className="flex items-center justify-between gap-6 py-5">
                <div className="flex items-start gap-4">
                  <Icon
                    className="mt-0.5 h-[24px] w-[24px] text-[#98A2B3]"
                    strokeWidth={1.8}
                  />

                  <div>
                    <p className="text-[18px] font-medium text-[#0F2340]">
                      {row.title}
                    </p>
                    <p className="mt-1 text-[15px] text-[#667085]">
                      {row.desc}
                    </p>
                  </div>
                </div>

                {row.enabled ? (
                  <SecondaryButton className="min-w-[96px]">
                    Enabled
                  </SecondaryButton>
                ) : (
                  <span className="text-[15px] font-medium text-[#344054]">
                    Disabled
                  </span>
                )}
              </div>

              {index !== rows.length - 1 ? (
                <div className="border-t border-[#EAECF0]" />
              ) : null}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function SecurityContent() {
  return (
    <div className="space-y-6">
      <Panel>
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
          Change Password
        </h2>

        <div className="mt-12 space-y-8">
          <Field label="Current Password" value="" type="password" />
          <Field label="New Password" value="" type="password" />
          <Field label="Confirm New Password" value="" type="password" />
        </div>

        <div className="mt-14 border-t border-[#EAECF0] pt-8">
          <div className="flex items-center justify-end gap-4">
            <SecondaryButton>Cancel</SecondaryButton>
            <PrimaryButton>Update Password</PrimaryButton>
          </div>
        </div>
      </Panel>

      <Panel>
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#EDF9F0]">
              <Shield className="h-[22px] w-[22px] text-[#16A34A]" />
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-[#0F2340]">
                Two-Factor Authentication
              </h3>
              <p className="mt-2 max-w-[760px] text-[15px] text-[#667085]">
                Add an extra layer of security to your account. We recommend
                enabling 2FA for all admin accounts.
              </p>

              <div className="mt-5">
                <TinyBadge text="Enabled" variant="green" />
              </div>
            </div>
          </div>

          <SecondaryButton>Configure</SecondaryButton>
        </div>
      </Panel>
    </div>
  );
}

function TeamContent() {
  const members = [
    {
      initial: "A",
      name: "Admin User",
      email: "admin@realestatelisbon.com",
      role: "Owner",
    },
    {
      initial: "C",
      name: "Content Manager",
      email: "content@realestatelisbon.com",
      role: "Editor",
    },
    {
      initial: "S",
      name: "Support Team",
      email: "support@realestatelisbon.com",
      role: "Viewer",
    },
  ];

  return (
    <Panel>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
            Team Members
          </h2>
          <p className="mt-2 text-[15px] text-[#667085]">
            Manage who has access to this dashboard
          </p>
        </div>

        <PrimaryButton className="px-5">Invite Member</PrimaryButton>
      </div>

      <div className="mt-12 space-y-5">
        {members.map((member) => (
          <div
            key={member.email}
            className="flex items-center justify-between gap-6 rounded-[18px] bg-[#F9FAFB] px-5 py-5"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#4D617A_0%,#C9A227_100%)] text-[20px] font-semibold text-white">
                {member.initial}
              </div>

              <div>
                <p className="text-[18px] font-medium text-[#0F2340]">
                  {member.name}
                </p>
                <p className="mt-1 text-[15px] text-[#667085]">{member.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <TinyBadge text={member.role} variant="blue" />
              <TinyBadge text="Active" variant="green" />
              <button
                type="button"
                className="text-[15px] font-medium text-[#0F2340]"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function BillingContent() {
  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
              Current Plan
            </h2>

            <div className="mt-14">
              <p className="text-[20px] font-semibold text-[#0F2340]">
                Enterprise Plan
              </p>
              <p className="mt-4 text-[17px] text-[#475467]">
                Unlimited users, advanced analytics, and priority support
              </p>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-[46px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
                  €499
                </span>
                <span className="text-[18px] text-[#475467]">/month</span>
              </div>
            </div>
          </div>

          <SecondaryButton>Change Plan</SecondaryButton>
        </div>
      </Panel>

      <Panel>
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
          Payment Method
        </h2>

        <div className="mt-12 rounded-[18px] bg-[#F9FAFB] px-5 py-5">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="flex h-[42px] w-[60px] items-center justify-center rounded-[10px] bg-[linear-gradient(135deg,#4D617A_0%,#C9A227_100%)]">
                <CreditCard className="h-[22px] w-[22px] text-white" />
              </div>

              <div>
                <p className="text-[18px] font-medium text-[#0F2340]">
                  •••• •••• •••• 4242
                </p>
                <p className="mt-1 text-[15px] text-[#667085]">Expires 12/25</p>
              </div>
            </div>

            <SecondaryButton>Update</SecondaryButton>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function IntegrationsContent() {
  const integrations = [
    {
      name: "Google Analytics",
      desc: "Track website traffic and user behavior",
      button: "Configure",
      primary: false,
    },
    {
      name: "Mailchimp",
      desc: "Email marketing and automation",
      button: "Configure",
      primary: false,
    },
    {
      name: "Stripe",
      desc: "Payment processing",
      button: "Configure",
      primary: false,
    },
    {
      name: "Slack",
      desc: "Team communication and notifications",
      button: "Connect",
      primary: true,
    },
  ];

  return (
    <Panel>
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
        Connected Integrations
      </h2>

      <div className="mt-12 space-y-5">
        {integrations.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-6 rounded-[18px] bg-[#F9FAFB] px-5 py-5"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[18px] border border-[#D0D5DD] bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)]">
                <Globe className="h-[26px] w-[26px] text-[#475467]" />
              </div>

              <div>
                <p className="text-[18px] font-medium text-[#0F2340]">
                  {item.name}
                </p>
                <p className="mt-1 text-[15px] text-[#667085]">{item.desc}</p>
              </div>
            </div>

            {item.primary ? (
              <PrimaryButton className="px-5">{item.button}</PrimaryButton>
            ) : (
              <SecondaryButton>{item.button}</SecondaryButton>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("Profile");

  return (
    <div className="space-y-8 pr-3 xl:pr-4">
      <div>
        <h1 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0F2340]">
          Settings
        </h1>
        <p className="mt-3 text-[18px] text-[#667085]">
          Manage your account and platform preferences
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[348px_minmax(0,1fr)]">
        <div className="h-fit rounded-[24px] border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
          <div className="space-y-[8px]">
            {settingsTabs.map((item) => (
              <SettingsNavItem
                key={item.label}
                label={item.label}
                icon={item.icon}
                active={item.label === activeTab}
                onClick={() => setActiveTab(item.label)}
              />
            ))}
          </div>
        </div>

        <div>
          {activeTab === "Profile" && <ProfileContent />}
          {activeTab === "Notifications" && <NotificationsContent />}
          {activeTab === "Security" && <SecurityContent />}
          {activeTab === "Team" && <TeamContent />}
          {activeTab === "Billing" && <BillingContent />}
          {activeTab === "Integrations" && <IntegrationsContent />}
        </div>
      </div>
    </div>
  );
}