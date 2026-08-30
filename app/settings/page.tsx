import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <Stack spacing={3}>
      <PageHeader
        title="Settings"
        description="Firm defaults and personal preferences for AuditFlow."
      />

      <SectionCard title="Profile">
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextField label="Full name" size="small" defaultValue="A. Iyer" fullWidth />
          <TextField label="Email" size="small" defaultValue="auditor@firm.example" fullWidth />
        </Stack>
      </SectionCard>

      <SectionCard title="Firm workspace">
        <TextField label="Firm name" size="small" defaultValue="Example & Co. LLP" fullWidth />
        <TextField label="Default reporting currency" size="small" defaultValue="INR" fullWidth />
      </SectionCard>

      <SectionCard title="Notifications">
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Email when a review is assigned to me"
        />
        <FormControlLabel
          control={<Switch />}
          label="Slack digest for missing documents (coming soon)"
        />
      </SectionCard>
    </Stack>
  );
}
