// app/packages/page.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle,
  Clock,
  FileText,
  Info,
  LineChart,
  Lock,
  MessageCircle,
  Shield,
  Sparkles,
  Users,
  UserCheck,
} from "lucide-react";

type RoleTab = "employers" | "jobseekers";
type BillingCycle = "monthly" | "sixMonth" | "annual";

type Tier = {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  accent: "starter" | "pro" | "advanced";
  // Base price is monthly. The other cycles apply discounts below.
  monthlyPriceZar: number;
  highlights: string[];
  rosterAccess: string[];
  includes?: string[];
  bestFor: string;
  ctaLabel: string;
};

const BILLING: Record<
  BillingCycle,
  {
    label: string;
    sublabel: string;
    months: number;
    discountPct: number; // discount vs monthly * months
    badge?: string;
  }
> = {
  monthly: {
    label: "Monthly",
    sublabel: "Highest flexibility",
    months: 1,
    discountPct: 0,
  },
  sixMonth: {
    label: "6-Month",
    sublabel: "Discounted commitment",
    months: 6,
    discountPct: 10,
    badge: "Save 10%",
  },
  annual: {
    label: "Annual",
    sublabel: "Best value",
    months: 12,
    discountPct: 20,
    badge: "Save 20%",
  },
};

function formatZar(amount: number) {
  // no Intl currency symbol formatting quirks in some environments; keep it clean
  return `R ${amount.toLocaleString("en-ZA")}`;
}

function calcCycleTotal(monthly: number, cycle: BillingCycle) {
  const { months, discountPct } = BILLING[cycle];
  const gross = monthly * months;
  const discount = gross * (discountPct / 100);
  return Math.round(gross - discount);
}

function calcEffectiveMonthly(monthly: number, cycle: BillingCycle) {
  const total = calcCycleTotal(monthly, cycle);
  const { months } = BILLING[cycle];
  return Math.round(total / months);
}

const EMPLOYER_TIERS: Tier[] = [
  {
    id: "employer-starter",
    name: "Starter",
    subtitle: "Small or single-facility employers",
    icon: <Building2 className="w-5 h-5" />,
    accent: "starter",
    monthlyPriceZar: 999,
    bestFor: "Independent pharmacies, clinics, and single-site teams.",
    ctaLabel: "Choose Starter",
    highlights: [
      "Limited active job postings",
      "Standard job visibility",
      "Basic candidate search (role + location)",
      "Verified employer badge (once approved)",
    ],
    rosterAccess: [
      "Facility roster view (read-only)",
      "Day / week calendar views",
      "Live roster view sharing (read-only)",
    ],
  },
  {
    id: "employer-professional",
    name: "Professional",
    subtitle: "Growing or multi-role facilities",
    icon: <Users className="w-5 h-5" />,
    accent: "pro",
    monthlyPriceZar: 1799,
    bestFor:
      "Busy facilities hiring across multiple roles with scheduling needs.",
    ctaLabel: "Choose Professional",
    highlights: [
      "Increased active job postings",
      "Priority job visibility",
      "Full candidate search (role, zone, availability, compensation bands)",
      "Basic analytics (views, applicants)",
    ],
    rosterAccess: [
      "Full roster creation and editing",
      "Staff assignment and reassignment",
      "Availability indicators",
      "Roster preview before publishing",
      "Change and swap requests",
      "Add non-subscribed staff (read-only roster link only)",
    ],
  },
  {
    id: "employer-advanced",
    name: "Advanced",
    subtitle: "Multi-facility or group employers",
    icon: <LineChart className="w-5 h-5" />,
    accent: "advanced",
    monthlyPriceZar: 2999,
    bestFor:
      "Pharmacy groups and high-volume employers operating across sites.",
    ctaLabel: "Choose Advanced",
    highlights: [
      "High job post limits",
      "Featured job listings",
      "Advanced candidate filtering",
      "Enhanced analytics",
    ],
    rosterAccess: [
      "Multi-facility roster management",
      "Advanced calendar views",
      "WhatsApp roster notifications (optional add-on)",
      "AI-assisted schedule optimisation (future capability)",
    ],
  },
];

const JOBSEEKER_TIERS: Tier[] = [
  {
    id: "seeker-core",
    name: "Core",
    subtitle: "Everything needed to get verified and work",
    icon: <Briefcase className="w-5 h-5" />,
    accent: "starter",
    monthlyPriceZar: 149,
    bestFor:
      "Job seekers who want the essentials: verified profile + roster basics.",
    ctaLabel: "Choose Core",
    highlights: [
      "Profile creation and activation",
      "Identity verification",
      "Role and location selection",
      "Standardised CV template",
      "Job applications",
    ],
    rosterAccess: [
      "Basic personal roster view (confirmed shifts only)",
      "Availability management",
    ],
  },
  {
    id: "seeker-professional",
    name: "Professional",
    subtitle: "Power tools for multi-facility schedules",
    icon: <CalendarDays className="w-5 h-5" />,
    accent: "pro",
    monthlyPriceZar: 249,
    bestFor:
      "Job seekers working across multiple facilities with complex schedules.",
    ctaLabel: "Choose Professional",
    highlights: [
      "Includes everything in Core",
      "Consolidated daily and weekly schedule views",
      "Conflict detection for overlapping shifts",
      "Enhanced notifications and availability controls",
    ],
    rosterAccess: [
      "Advanced personal roster management (multiple facilities)",
      "New job seeker alert eligibility (where enabled)",
    ],
  },
];

export default function PackagesPage() {
  const [activeTab, setActiveTab] = useState<RoleTab>("employers");
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  const tiers = useMemo(() => {
    return activeTab === "employers" ? EMPLOYER_TIERS : JOBSEEKER_TIERS;
  }, [activeTab]);

  return (
    <div className="section-padding py-12 md:py-20">
      {/* Header */}
      <div className="text-center mb-10 md:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#59a52c]/10 text-[#2f6f12] text-sm font-medium">
          <Shield className="w-4 h-4" />
          Packages & Pricing
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mt-4 mb-5">
          Paid access. Verified participation.
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Ambassadex is fully package-gated — no free access for employers or
          job seekers. Choose your role, select a billing cycle, and purchase a
          package to unlock profile creation. Platform access is granted only
          after verification.
        </p>
      </div>

      {/* Global access rule cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <InfoCard
          icon={<Lock className="w-5 h-5" />}
          title="Access & Payment Rule"
          points={[
            "Choose Employer or Job Seeker first",
            "Purchase a paid package before profile creation",
            "Payment unlocks profile creation (not platform access)",
          ]}
        />
        <InfoCard
          icon={<BadgeCheck className="w-5 h-5" />}
          title="After Payment"
          points={[
            "Package becomes Active",
            "Account enters Verification Pending",
            "No platform features until verification completes",
          ]}
        />
        <InfoCard
          icon={<Clock className="w-5 h-5" />}
          title="Enforcement & Lifecycle"
          points={[
            "Expired: Day 0 (posting/applications disabled)",
            "Grace: Day 1–30 (read-only roster)",
            "Inactive: Day 31–90 • Archived: 12–24 months",
          ]}
        />
      </div>

      {/* Role Tabs + Billing */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          {/* Role tabs */}
          <div className="inline-flex bg-gray-100 rounded-2xl p-1 w-full md:w-auto">
            <TabButton
              active={activeTab === "employers"}
              onClick={() => setActiveTab("employers")}
              icon={<Building2 className="w-4 h-4" />}
              label="Employers"
            />
            <TabButton
              active={activeTab === "jobseekers"}
              onClick={() => setActiveTab("jobseekers")}
              icon={<Briefcase className="w-4 h-4" />}
              label="Job Seekers"
            />
          </div>

          {/* Billing toggle */}
          <div className="bg-white border border-gray-200 rounded-2xl p-2 w-full md:w-auto">
            <div className="grid grid-cols-3 gap-2">
              <CycleButton cycle="monthly" current={cycle} onClick={setCycle} />
              <CycleButton
                cycle="sixMonth"
                current={cycle}
                onClick={setCycle}
              />
              <CycleButton cycle="annual" current={cycle} onClick={setCycle} />
            </div>
          </div>
        </div>

        {/* Job seeker visibility notice */}
        {activeTab === "jobseekers" && (
          <div className="mb-6 border border-gray-200 rounded-2xl bg-white p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 w-9 h-9 rounded-xl bg-[#59a52c]/10 flex items-center justify-center text-[#2f6f12]">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#111111] text-lg">
                  Job seeker packages don’t affect job visibility.
                </h3>
                <p className="text-gray-600 mt-1">
                  Once verified, all job seekers are searchable by employers and
                  may apply for suitable roles. Package differences apply only
                  to personal workflow tools, roster functionality, and
                  notifications.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Pricing grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((t) => (
            <TierCard key={t.id} tier={t} role={activeTab} cycle={cycle} />
          ))}
        </div>

        {/* Optional add-ons */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 border border-gray-200 rounded-2xl bg-white p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#59a52c]/10 text-[#2f6f12] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111111]">
                  Optional add-ons
                </h3>
                <p className="text-gray-600 mt-1">
                  Add-ons are billed separately, do not override base limits,
                  and are controlled by administrators. Availability depends on
                  your tier.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
              <AddonCard
                icon={<MessageCircle className="w-5 h-5" />}
                title="WhatsApp roster notifications"
                desc="Optional roster updates via WhatsApp (where enabled)."
              />
              <AddonCard
                icon={<BadgeCheck className="w-5 h-5" />}
                title="Featured job boosts"
                desc="Boost visibility for critical roles (tier-gated)."
              />
              <AddonCard
                icon={<FileText className="w-5 h-5" />}
                title="Extra active job slots"
                desc="Add capacity without changing your base package."
              />
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl bg-white p-6">
            <h3 className="text-xl font-bold text-[#111111] mb-3">
              Refunds & cancellations
            </h3>

            <div className="space-y-3 text-gray-600">
              <div className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-[#59a52c] mt-0.5" />
                <p>
                  Packages are{" "}
                  <span className="font-semibold text-[#111111]">
                    non-refundable once activated
                  </span>
                  . Activation occurs when payment completes and profile
                  creation is unlocked.
                </p>
              </div>
              <div className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-[#59a52c] mt-0.5" />
                <p>
                  You may cancel auto-renewal anytime; access stays active until
                  the end of the paid period.
                </p>
              </div>
              <div className="flex gap-2">
                <Shield className="w-5 h-5 text-[#59a52c] mt-0.5" />
                <p>
                  Admin-only exceptional refunds may be considered for duplicate
                  charges, technical failures, or verification rejection before
                  any platform access is granted.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Admin controls + loyalty note */}
        <div className="mt-10 border border-gray-200 rounded-2xl bg-white p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#59a52c]/10 text-[#2f6f12] flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#111111]">
                  Administration & controls
                </h3>
                <p className="text-gray-600 mt-1">
                  Administrators may create and modify packages, adjust limits
                  and entitlements, enable or disable add-ons, and override
                  package status where operationally required.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#59a52c]/10 text-[#2f6f12] flex items-center justify-center">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#111111]">
                  Loyalty & reliability indicators
                </h3>
                <p className="text-gray-600 mt-1">
                  Renewals, long-term commitments, and consistent platform usage
                  may influence internal reliability and loyalty mechanisms that
                  can offset renewals, support upgrades, or unlock limited
                  add-ons.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl bg-[#111111] text-white p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                Ready to get verified and start using Ambassadex?
              </h3>
              <p className="text-white/80 mt-2 max-w-2xl">
                Choose a package to unlock profile creation. Your account then
                moves to{" "}
                <span className="font-semibold text-white">
                  Verification Pending
                </span>
                . Platform features unlock only after approval.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-2xl px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/15 transition">
                <Info className="w-4 h-4 mr-2" />
                How it works
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-2xl px-5 py-3 bg-[#59a52c] hover:bg-[#4b8f24] transition font-semibold">
                <CheckCircle className="w-4 h-4 mr-2" />
                Select package & continue
              </Link>
            </div>
          </div>
        </div>

        {/* Footnote */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Pricing shown in ZAR. Longer commitments offer better value. Upgrades
          apply immediately. No hidden fees.
        </p>
      </div>
    </div>
  );
}

/* --------------------------- components --------------------------- */

function InfoCard({
  icon,
  title,
  points,
}: {
  icon: React.ReactNode;
  title: string;
  points: string[];
}) {
  return (
    <div className="border border-gray-200 rounded-2xl bg-white p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#59a52c]/10 text-[#2f6f12] flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-[#111111]">{title}</h3>
          <ul className="mt-2 space-y-1 text-gray-600">
            {points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#59a52c]" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold transition",
        active
          ? "bg-white text-[#111111] shadow-sm border border-gray-200"
          : "text-gray-600 hover:text-[#111111]",
      ].join(" ")}>
      {icon}
      {label}
    </button>
  );
}

function CycleButton({
  cycle,
  current,
  onClick,
}: {
  cycle: BillingCycle;
  current: BillingCycle;
  onClick: (c: BillingCycle) => void;
}) {
  const meta = BILLING[cycle];
  const active = current === cycle;

  return (
    <button
      type="button"
      onClick={() => onClick(cycle)}
      className={[
        "rounded-xl px-3 py-2 text-left transition border",
        active
          ? "bg-[#59a52c]/10 border-[#59a52c]/30"
          : "bg-white border-gray-200 hover:border-gray-300",
      ].join(" ")}>
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm font-semibold text-[#111111]">{meta.label}</div>
        {meta.badge && (
          <span className="text-xs font-semibold text-[#2f6f12] bg-[#59a52c]/15 px-2 py-0.5 rounded-full">
            {meta.badge}
          </span>
        )}
      </div>
      <div className="text-xs text-gray-600 mt-0.5">{meta.sublabel}</div>
    </button>
  );
}

function TierCard({
  tier,
  role,
  cycle,
}: {
  tier: Tier;
  role: RoleTab;
  cycle: BillingCycle;
}) {
  const total = calcCycleTotal(tier.monthlyPriceZar, cycle);
  const effMonthly = calcEffectiveMonthly(tier.monthlyPriceZar, cycle);

  const ring =
    tier.accent === "pro"
      ? "ring-2 ring-[#59a52c]/25"
      : tier.accent === "advanced"
        ? "ring-2 ring-[#111111]/10"
        : "";

  const headerBadge =
    tier.accent === "pro"
      ? { text: "Most popular", cls: "bg-[#59a52c] text-white" }
      : tier.accent === "advanced"
        ? { text: "Scale", cls: "bg-[#111111] text-white" }
        : { text: "Starter", cls: "bg-[#59a52c]/10 text-[#2f6f12]" };

  return (
    <div className={`border border-gray-200 rounded-2xl bg-white p-6 ${ring}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#111111]">
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
            {tier.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold">{tier.name}</h3>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${headerBadge.cls}`}>
                {headerBadge.text}
              </span>
            </div>
            <p className="text-gray-600 text-sm mt-0.5">{tier.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="text-gray-500 text-sm">
          Per {BILLING[cycle].label.toLowerCase()}
        </div>
        <div className="flex items-end gap-2 mt-1">
          <div className="text-3xl font-bold text-[#111111]">
            {formatZar(total)}
          </div>
          <div className="text-sm text-gray-600 mb-1">
            ({formatZar(effMonthly)}/mo)
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
          <Lock className="w-4 h-4" />
          Unlocks profile creation → verification required for access
        </div>
      </div>

      <p className="text-gray-600 mt-4 text-sm">{tier.bestFor}</p>

      <div className="mt-5">
        <div className="text-sm font-semibold text-[#111111] mb-2">
          What’s included
        </div>
        <ul className="space-y-2">
          {tier.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-gray-600 text-sm">
              <CheckCircle className="w-4 h-4 text-[#59a52c] mt-0.5" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-5 border-t border-gray-100">
        <div className="text-sm font-semibold text-[#111111] mb-2">
          Roster access
        </div>
        <ul className="space-y-2">
          {tier.rosterAccess.map((r) => (
            <li key={r} className="flex gap-2 text-gray-600 text-sm">
              <CalendarDays className="w-4 h-4 text-[#59a52c] mt-0.5" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <Link
          href={`/register?role=${role}&tier=${tier.id}&cycle=${cycle}`}
          className={[
            "w-full inline-flex items-center justify-center rounded-2xl px-5 py-3 font-semibold transition",
            tier.accent === "pro"
              ? "bg-[#59a52c] hover:bg-[#4b8f24] text-white"
              : tier.accent === "advanced"
                ? "bg-[#111111] hover:bg-black text-white"
                : "bg-gray-100 hover:bg-gray-200 text-[#111111]",
          ].join(" ")}>
          {tier.ctaLabel}
        </Link>

        <div className="mt-3 text-xs text-gray-500 flex items-center gap-2">
          <Shield className="w-4 h-4" />
          No hidden fees • Upgrades apply immediately
        </div>
      </div>
    </div>
  );
}

function AddonCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="border border-gray-200 rounded-2xl p-4 bg-white">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#59a52c]/10 text-[#2f6f12] flex items-center justify-center">
          {icon}
        </div>
        <div>
          <div className="font-bold text-[#111111]">{title}</div>
          <div className="text-sm text-gray-600 mt-1">{desc}</div>
        </div>
      </div>
    </div>
  );
}
