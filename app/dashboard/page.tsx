import type { Metadata } from "next";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { AppLinkButton } from "@/components/ui/AppLinkButton";
import { PendingReviewsList } from "@/features/reviews/components/PendingReviewsList";
import { MissingDocumentsList } from "@/features/documents/components/MissingDocumentsList";
import { getEngagements, PRIMARY_ENGAGEMENT_ID } from "@/lib/api/engagement.api";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const engagements = await getEngagements();

  return (
    <Stack spacing={3}>
      <PageHeader
        eyebrow="Workspace"
        title="Today in AuditFlow"
        description="Active engagements, reviews, and open document requests across the firm."
      />

      <SectionCard
        title="Active audit engagements"
        description="Files currently in planning, fieldwork, or review."
        actions={
          <AppLinkButton href="/engagements" size="small" variant="outlined">
            View all
          </AppLinkButton>
        }
      >
        {engagements.length === 0 ? (
          <EmptyState
            title="No active engagements"
            description="Create an engagement to get started."
          />
        ) : (
          <List dense disablePadding>
            {engagements.map((e) => (
              <ListItem
                key={e.id}
                disablePadding
                className="py-2"
                secondaryAction={<StatusChip status={{ kind: "engagement", value: e.status }} />}
              >
                <ListItemText
                  primary={
                    <Link
                      href={`/engagements/${e.id}`}
                      className="text-sm font-medium text-slate-900 hover:underline"
                    >
                      {e.clientName}
                    </Link>
                  }
                  secondary={
                    <span className="text-slate-600">
                      {e.name} · Period ended {e.periodEnd}
                    </span>
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </SectionCard>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
        <SectionCard
          className="flex-1"
          title="Pending reviews"
          description="Working papers waiting on reviewer sign-off."
          actions={
            <AppLinkButton href="/reviews" size="small" variant="text">
              Open queue
            </AppLinkButton>
          }
        >
          <PendingReviewsList limit={4} />
        </SectionCard>

        <SectionCard
          className="flex-1"
          title="Missing documents"
          description="Outstanding client uploads referenced by fieldwork."
          actions={
            <AppLinkButton href="/documents" size="small" variant="text">
              Requests
            </AppLinkButton>
          }
        >
          <MissingDocumentsList />
        </SectionCard>
      </Stack>

      <SectionCard cardProps={{ variant: "outlined", className: "border-slate-200 bg-slate-50/60" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}
        >
          <div>
            <Typography variant="subtitle2" className="text-slate-900">
              Resume fieldwork
            </Typography>
            <Typography variant="body2" className="text-slate-600">
              ABC Pvt Ltd — Revenue section working papers.
            </Typography>
          </div>
          <AppLinkButton
            href={`/engagements/${PRIMARY_ENGAGEMENT_ID}/sections/revenue`}
            variant="contained"
          >
            Open section
          </AppLinkButton>
        </Stack>
      </SectionCard>
    </Stack>
  );
}
