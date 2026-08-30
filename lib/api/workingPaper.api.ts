import type { AuditSectionSlug } from "@/features/section/types";
import type { WorkingPaperLine, WorkingPaperSeed } from "@/features/working-paper/types";
import { delay } from "./_client";

const linesBySection: Record<AuditSectionSlug, WorkingPaperLine[]> = {
  planning: [
    { label: "Overall materiality (planning)", previousYear: 2_200_000, currentYear: 2_500_000 },
  ],
  "trial-balance": [
    { label: "Total revenue (TB)", previousYear: 184_200_000, currentYear: 201_450_000 },
    { label: "Total expenses (TB)", previousYear: 172_900_000, currentYear: 188_300_000 },
  ],
  revenue: [
    { label: "Product revenue", previousYear: 152_400_000, currentYear: 168_900_000 },
    { label: "Service revenue", previousYear: 31_800_000, currentYear: 32_550_000 },
  ],
  expenses: [
    { label: "Employee benefits", previousYear: 42_100_000, currentYear: 45_800_000 },
    { label: "Other operating expenses", previousYear: 18_300_000, currentYear: 19_050_000 },
  ],
  compliance: [
    { label: "Statutory dues (aggregate)", previousYear: 9_400_000, currentYear: 10_150_000 },
  ],
  completion: [{ label: "Unadjusted misstatements (net)", previousYear: 0, currentYear: 0 }],
};

export async function getWorkingPaper(
  _engagementId: string,
  section: AuditSectionSlug,
  procedureId: string,
): Promise<WorkingPaperSeed> {
  await delay();
  return {
    procedureId,
    lines: (linesBySection[section] ?? []).map((l) => ({ ...l })),
  };
}
