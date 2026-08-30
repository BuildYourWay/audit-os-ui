import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppLinkButton } from "@/components/ui/AppLinkButton";
import { SectionCard } from "@/components/ui/SectionCard";

export default function NotFound() {
  return (
    <Stack spacing={3}>
      <SectionCard title="Not found" description="We couldn't find what you were looking for.">
        <Typography variant="body2" className="text-slate-600">
          The page or resource may have been moved, or the link is no longer valid.
        </Typography>
        <div className="pt-1">
          <AppLinkButton href="/dashboard" variant="contained">
            Back to dashboard
          </AppLinkButton>
        </div>
      </SectionCard>
    </Stack>
  );
}
