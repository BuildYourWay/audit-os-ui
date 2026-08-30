import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProcedureList } from "@/features/section/components/ProcedureList";
import { WorkingPaper } from "@/features/working-paper/components/WorkingPaper";
import { AiAssistantPanel } from "@/features/section/components/AiAssistantPanel";
import { SectionInsightSummary } from "@/features/insights/components/SectionInsightSummary";
import { isAuditSectionSlug, sectionLabel } from "@/lib/api/section.api";
import { getEngagement } from "@/lib/api/engagement.api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; section: string }>;
}): Promise<Metadata> {
  const { id, section } = await params;
  if (!isAuditSectionSlug(section)) return { title: "Section" };
  const engagement = await getEngagement(id);
  if (!engagement) return { title: sectionLabel(section) };
  return { title: `${sectionLabel(section)} · ${engagement.clientName}` };
}

export default async function SectionWorkspacePage({
  params,
}: {
  params: Promise<{ id: string; section: string }>;
}) {
  const { id, section } = await params;
  if (!isAuditSectionSlug(section)) notFound();

  const engagement = await getEngagement(id);
  if (!engagement) notFound();

  const label = sectionLabel(section);

  return (
    <Box className="space-y-3">
      <Breadcrumbs
        items={[
          { label: "Engagements", href: "/engagements" },
          { label: engagement.clientName, href: `/engagements/${id}` },
          { label },
        ]}
      />
      <div>
        <Typography variant="h6" component="h2" className="text-slate-900">
          Section workspace
        </Typography>
        <Typography variant="body2" className="text-slate-600">
          {label} · {engagement.clientName}
        </Typography>
      </div>

      {/* <SectionInsightSummary engagementId={id} section={section} /> */}

      <Box
        className="grid gap-4"
        sx={{
          gridTemplateColumns: { xs: "1fr", lg: "280px minmax(0, 1fr) 320px" },
          alignItems: "stretch",
        }}
      >
        <ProcedureList engagementId={id} section={section} title={label} />
        <WorkingPaper
          engagementId={id}
          section={section}
          title={`${label} — summary lead schedule`}
          currency={engagement.currency}
        />
        <AiAssistantPanel
          engagementId={id}
          section={section}
          contextLabel={`${engagement.clientName} · ${label}`}
        />
      </Box>
    </Box>
  );
}
