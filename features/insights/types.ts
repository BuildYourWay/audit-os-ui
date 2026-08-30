export type InsightType = "warning" | "error" | "info";

export type Insight = {
  id: string;
  type: InsightType;
  message: string;
};

/** Severity ordering for "worst-of" reductions (higher = more severe). */
export const INSIGHT_WEIGHT: Record<InsightType, number> = {
  info: 1,
  warning: 2,
  error: 3,
};

export function worstSeverity(insights: Insight[]): InsightType | null {
  if (insights.length === 0) return null;
  return insights.reduce<InsightType>((acc, i) => {
    return INSIGHT_WEIGHT[i.type] > INSIGHT_WEIGHT[acc] ? i.type : acc;
  }, insights[0].type);
}
