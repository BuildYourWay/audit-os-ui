import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Stack from "@mui/material/Stack";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EngagementHeader } from "@/features/engagement/components/EngagementHeader";
import { EngagementSectionNav } from "@/features/engagement/components/EngagementSectionNav";
import { getEngagement } from "@/lib/api/engagement.api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const engagement = await getEngagement(id);
  if (!engagement) return { title: "Engagement" };
  return { title: `${engagement.clientName} · Engagement` };
}

export default async function EngagementLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const engagement = await getEngagement(id);
  if (!engagement) notFound();

  return (
    <Stack spacing={2.5} className="pb-8">
      <Breadcrumbs
        items={[
          { label: "Engagements", href: "/engagements" },
          { label: engagement.clientName },
        ]}
      />
      <EngagementHeader engagement={engagement} />
      <EngagementSectionNav engagementId={id} />
      {children}
    </Stack>
  );
}
