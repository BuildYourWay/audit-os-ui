import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import { PageHeader } from "@/components/ui/PageHeader";
import { DocumentChecklist } from "@/features/documents/components/DocumentChecklist";

export const metadata: Metadata = {
  title: "Documents",
};

export default function DocumentsPage() {
  return (
    <Stack spacing={3}>
      <PageHeader
        title="Document requests"
        description="Checklist view for outstanding client uploads linked to fieldwork."
      />
      <DocumentChecklist />
    </Stack>
  );
}
