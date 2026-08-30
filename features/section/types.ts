export type AuditSectionSlug =
  | "planning"
  | "trial-balance"
  | "revenue"
  | "expenses"
  | "compliance"
  | "completion";

export type AuditSection = {
  slug: AuditSectionSlug;
  label: string;
};

export type ProcedureStatus = "open" | "in_progress" | "cleared";

export type Procedure = {
  id: string;
  ref: string;
  title: string;
  status: ProcedureStatus;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  ts: number;
  pending?: boolean;
};
