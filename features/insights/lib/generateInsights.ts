import type { ProcedureStatus } from "@/features/section/types";
import type {
  ConclusionStatus,
  EvidenceFile,
  WorkingPaperLine,
} from "@/features/working-paper/types";
import type { Insight } from "@/features/insights/types";

export type GenerateInsightsInput = {
  /** Working paper line items. Pass `undefined` to skip variance check (e.g. data not loaded). */
  lines?: WorkingPaperLine[];
  /** Evidence files attached. Pass `undefined` to skip the evidence check. */
  evidence?: EvidenceFile[];
  /** Conclusion status. Pass `undefined` to skip the conclusion check. */
  conclusion?: ConclusionStatus;
  /** Procedure status as currently displayed (overlay-aware). */
  procedureStatus?: ProcedureStatus;
};

const VARIANCE_THRESHOLD_PCT = 20;

function variancePct(py: number, cy: number): number {
  if (py === 0) return cy === 0 ? 0 : Number.POSITIVE_INFINITY;
  return Math.abs((cy - py) / py) * 100;
}

/**
 * Pure, stateless rules that turn working-paper data + procedure status into a
 * list of audit insights. Order: warnings first (variance), then blockers
 * (missing evidence), then informational nudges.
 */
export function generateInsights(input: GenerateInsightsInput): Insight[] {
  const insights: Insight[] = [];

  if (input.lines && input.lines.length > 0) {
    const hasHighVariance = input.lines.some(
      (l) => variancePct(l.previousYear, l.currentYear) > VARIANCE_THRESHOLD_PCT,
    );
    if (hasHighVariance) {
      insights.push({
        id: "variance",
        type: "warning",
        message: "High variance detected — exceeds the 20% threshold",
      });
    }
  }

  if (input.evidence !== undefined && input.evidence.length === 0) {
    insights.push({
      id: "evidence",
      type: "error",
      message: "No supporting evidence uploaded for this procedure",
    });
  }

  if (input.conclusion !== undefined && input.conclusion === "pending") {
    insights.push({
      id: "conclusion",
      type: "info",
      message: "Conclusion not finalized yet",
    });
  }

  if (input.procedureStatus === "open") {
    insights.push({
      id: "status",
      type: "info",
      message: "Procedure has not been started yet",
    });
  }

  return insights;
}
