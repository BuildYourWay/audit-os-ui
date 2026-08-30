import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReviewsWorkspace } from "@/features/reviews/components/ReviewsWorkspace";

export const metadata: Metadata = {
  title: "Reviews",
};

export default function ReviewsPage() {
  return (
    <Stack spacing={3}>
      <PageHeader
        title="Reviews"
        description="Review queue, timeline, and sign-off for this engagement cycle."
      />
      <ReviewsWorkspace />
    </Stack>
  );
}
