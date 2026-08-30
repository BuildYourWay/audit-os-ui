export type ReviewStatus = "pending" | "approved" | "rejected";

export type ReviewItem = {
  id: string;
  engagement: string;
  clientName: string;
  workingPaper: string;
  reviewer: string;
  due: string;
};

export type ReviewComment = {
  id: string;
  author: string;
  when: string;
  body: string;
};

export type ReviewWithStatus = ReviewItem & { status: ReviewStatus };
