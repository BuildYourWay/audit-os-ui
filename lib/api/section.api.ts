import type {
  AuditSection,
  AuditSectionSlug,
  Procedure,
} from "@/features/section/types";
import { delay } from "./_client";

const sectionsSeed: AuditSection[] = [
  { slug: "planning", label: "Planning" },
  { slug: "trial-balance", label: "Trial Balance" },
  { slug: "revenue", label: "Revenue" },
  { slug: "expenses", label: "Expenses" },
  { slug: "compliance", label: "Compliance" },
  { slug: "completion", label: "Completion" },
];

const proceduresBySection: Record<AuditSectionSlug, Procedure[]> = {
  planning: [
    { id: "p1", ref: "AP-01", title: "Engagement acceptance & continuance", status: "cleared" },
    { id: "p2", ref: "AP-02", title: "Team briefing & independence checks", status: "cleared" },
    { id: "p3", ref: "AP-03", title: "Materiality & performance materiality", status: "in_progress" },
  ],
  "trial-balance": [
    { id: "tb1", ref: "TB-01", title: "TB tie-out to GL", status: "cleared" },
    { id: "tb2", ref: "TB-02", title: "Lead schedule — Revenue", status: "in_progress" },
    { id: "tb3", ref: "TB-03", title: "Lead schedule — Expenses", status: "open" },
  ],
  revenue: [
    { id: "r1", ref: "REV-01", title: "Revenue recognition policy review", status: "cleared" },
    { id: "r2", ref: "REV-02", title: "Cut-off testing — outbound shipments", status: "in_progress" },
    { id: "r3", ref: "REV-03", title: "Sample testing of credit notes", status: "open" },
  ],
  expenses: [
    { id: "e1", ref: "EXP-01", title: "Payroll substantive procedures", status: "open" },
    { id: "e2", ref: "EXP-02", title: "Repairs & maintenance analytical review", status: "open" },
  ],
  compliance: [
    { id: "c1", ref: "CMP-01", title: "Companies Act disclosures checklist", status: "in_progress" },
    { id: "c2", ref: "CMP-02", title: "CARO 2020 reporting requirements", status: "open" },
  ],
  completion: [
    { id: "x1", ref: "CMP-90", title: "Audit completion checklist", status: "open" },
    { id: "x2", ref: "CMP-91", title: "Partner review sign-off", status: "open" },
  ],
};

export const SECTION_SLUGS: readonly AuditSectionSlug[] = sectionsSeed.map((s) => s.slug);

export function isAuditSectionSlug(value: string): value is AuditSectionSlug {
  return SECTION_SLUGS.includes(value as AuditSectionSlug);
}

export function sectionLabel(slug: AuditSectionSlug): string {
  return sectionsSeed.find((s) => s.slug === slug)?.label ?? slug;
}

export async function getSections(_engagementId: string): Promise<AuditSection[]> {
  await delay();
  return sectionsSeed.map((s) => ({ ...s }));
}

export async function getProcedures(
  _engagementId: string,
  section: AuditSectionSlug,
): Promise<Procedure[]> {
  await delay();
  return (proceduresBySection[section] ?? []).map((p) => ({ ...p }));
}
