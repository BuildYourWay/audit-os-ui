import type { ReviewComment, ReviewItem } from "@/features/reviews/types";
import { delay } from "./_client";

const reviewQueueSeed: ReviewItem[] = [
  {
    id: "rev-1",
    engagement: "ABC Pvt Ltd",
    clientName: "ABC Pvt Ltd",
    workingPaper: "WP-REV-04 · Cut-off testing",
    reviewer: "R. Mehta",
    due: "Today",
  },
  {
    id: "rev-2",
    engagement: "Northwind Logistics LLP",
    clientName: "Northwind Logistics LLP",
    workingPaper: "WP-FA-11 · Impairment memo",
    reviewer: "S. Kapoor",
    due: "Tomorrow",
  },
  {
    id: "rev-3",
    engagement: "ABC Pvt Ltd",
    clientName: "ABC Pvt Ltd",
    workingPaper: "WP-TB-02 · Lead schedule — Trade payables",
    reviewer: "A. Iyer",
    due: "Apr 22",
  },
];

const reviewCommentsSeed: Record<string, ReviewComment[]> = {
  "rev-1": [
    {
      id: "rev-1-c-1",
      author: "R. Mehta",
      when: "Today · 10:14",
      body: "Flagged cut-off sample #4 for re-performance.",
    },
    {
      id: "rev-1-c-2",
      author: "A. Iyer",
      when: "Today · 09:02",
      body: "Requested updated bank confirmation PDFs.",
    },
  ],
  "rev-2": [
    {
      id: "rev-2-c-1",
      author: "Partner",
      when: "Yesterday",
      body: "Materiality approved as drafted; reconfirm impairment indicators.",
    },
  ],
  "rev-3": [
    {
      id: "rev-3-c-1",
      author: "A. Iyer",
      when: "2 days ago",
      body: "Trade payables aging tied out to subledger.",
    },
  ],
};

export async function getReviews(): Promise<ReviewItem[]> {
  await delay();
  return reviewQueueSeed.map((r) => ({ ...r }));
}

export async function getReviewComments(reviewId: string): Promise<ReviewComment[]> {
  await delay();
  return (reviewCommentsSeed[reviewId] ?? []).map((c) => ({ ...c }));
}
