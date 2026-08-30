import Link from "next/link";
import { notFound } from "next/navigation";
import Stack from "@mui/material/Stack";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { SectionCard } from "@/components/ui/SectionCard";
import { AppLinkButton } from "@/components/ui/AppLinkButton";
import { PendingReviewsList } from "@/features/reviews/components/PendingReviewsList";
import { MissingDocumentsList } from "@/features/documents/components/MissingDocumentsList";
import { getEngagement } from "@/lib/api/engagement.api";
import { getSections } from "@/lib/api/section.api";

export default async function EngagementOverviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [engagement, sections] = await Promise.all([getEngagement(id), getSections(id)]);
  if (!engagement) notFound();

  return (
    <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ alignItems: "flex-start" }}>
      <SectionCard
        className="flex-1"
        title="Sections"
        description="Open a section to access procedures and working papers."
      >
        <List dense disablePadding>
          {sections.map((s) => (
            <ListItem key={s.slug} disablePadding className="py-1.5">
              <ListItemText
                primary={
                  <Link
                    href={`/engagements/${id}/sections/${s.slug}`}
                    className="text-sm font-medium text-blue-700 hover:underline"
                  >
                    {s.label}
                  </Link>
                }
                secondary={
                  <span className="text-xs text-slate-500">Working papers & evidence</span>
                }
              />
            </ListItem>
          ))}
        </List>
      </SectionCard>

      <Stack spacing={3} className="flex-1">
        <SectionCard
          title="Reviews touching this client"
          actions={
            <AppLinkButton href="/reviews" size="small" variant="text">
              Open queue
            </AppLinkButton>
          }
        >
          <PendingReviewsList clientFilter={engagement.clientName} />
        </SectionCard>

        <SectionCard
          title="Missing documents"
          actions={
            <AppLinkButton href="/documents" size="small" variant="text">
              Manage requests
            </AppLinkButton>
          }
        >
          <MissingDocumentsList clientFilter={engagement.clientName} />
        </SectionCard>
      </Stack>
    </Stack>
  );
}
