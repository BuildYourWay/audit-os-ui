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
import { getEngagements } from "@/lib/api/engagement.api";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Engagements",
};

export default async function EngagementsPage() {
  const engagements = await getEngagements();

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Engagements"
        description="Audit files currently in execution or review."
      />
      <SectionCard>
        <List disablePadding>
          {engagements.map((e) => (
            <ListItem
              key={e.id}
              className="mb-2 rounded-lg border border-slate-200/80 bg-slate-50/40 px-4 py-3"
              secondaryAction={<StatusChip status={{ kind: "engagement", value: e.status }} />}
            >
              <ListItemText
                primary={
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ alignItems: "center", flexWrap: "wrap" }}
                  >
                    <Link
                      href={`/engagements/${e.id}`}
                      className="text-sm font-semibold text-slate-900 hover:underline"
                    >
                      {e.clientName}
                    </Link>
                    <Typography variant="caption" className="text-slate-500">
                      {e.periodEnd}
                    </Typography>
                  </Stack>
                }
                secondary={
                  <span className="text-slate-600">
                    {e.name} · Materiality {formatCurrency(e.materiality, e.currency)}
                  </span>
                }
              />
            </ListItem>
          ))}
        </List>
      </SectionCard>
    </Stack>
  );
}
