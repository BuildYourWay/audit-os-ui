import * as React from "react";
import ReportProblemRoundedIcon from "@mui/icons-material/ReportProblemRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { Insight, InsightType } from "@/features/insights/types";

type GroupTone = {
  label: string;
  Icon: React.ComponentType<{ fontSize?: "small" | "inherit" | "medium" | "large" }>;
  container: string;
  iconColor: string;
  headerColor: string;
  itemBullet: string;
  itemText: string;
};

const TONE: Record<InsightType, GroupTone> = {
  error: {
    label: "Issues",
    Icon: ReportProblemRoundedIcon,
    container: "border-rose-200 bg-rose-50",
    iconColor: "text-rose-600",
    headerColor: "text-rose-900",
    itemBullet: "bg-rose-500",
    itemText: "text-rose-900",
  },
  warning: {
    label: "Warnings",
    Icon: WarningAmberRoundedIcon,
    container: "border-amber-200 bg-amber-50",
    iconColor: "text-amber-600",
    headerColor: "text-amber-900",
    itemBullet: "bg-amber-500",
    itemText: "text-amber-900",
  },
  info: {
    label: "Notes",
    Icon: InfoOutlinedIcon,
    container: "border-blue-200 bg-blue-50",
    iconColor: "text-blue-600",
    headerColor: "text-blue-900",
    itemBullet: "bg-blue-500",
    itemText: "text-blue-900",
  },
};

// Render order (most severe first).
const ORDER: InsightType[] = ["error", "warning", "info"];

export function InsightPanel({
  insights,
  className,
}: {
  insights: Insight[];
  className?: string;
}) {
  if (insights.length === 0) return null;

  const groups = ORDER.map((type) => ({
    type,
    items: insights.filter((i) => i.type === type),
  })).filter((g) => g.items.length > 0);

  const total = insights.length;
  const headerLabel =
    total === 1 ? "1 item requires attention" : `${total} items require attention`;

  return (
    <section
      aria-label="Audit insights"
      className={[
        "rounded-lg border border-slate-200/80 bg-white p-3",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mb-2 text-sm font-semibold text-slate-800">{headerLabel}</div>

      <div className="space-y-2">
        {groups.map(({ type, items }) => {
          const tone = TONE[type];
          const Icon = tone.Icon;
          return (
            <div
              key={type}
              className={[
                "rounded-md border px-3 py-2 transition-colors duration-150",
                tone.container,
              ].join(" ")}
            >
              <div
                className={[
                  "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide",
                  tone.headerColor,
                ].join(" ")}
              >
                <Icon fontSize="small" />
                <span className={tone.iconColor.replace("text-", "")}>
                  <span className={tone.headerColor}>{tone.label}</span>
                </span>
                <span className={tone.headerColor}>({items.length})</span>
              </div>
              <ul className="mt-1.5 space-y-1">
                {items.map((i) => (
                  <li
                    key={i.id}
                    className={["flex items-start gap-2 text-sm", tone.itemText].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "mt-1.5 inline-block size-1.5 shrink-0 rounded-full",
                        tone.itemBullet,
                      ].join(" ")}
                    />
                    <span>{i.message}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
