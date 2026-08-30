import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { StatusChip } from "@/components/ui/StatusChip";
import { formatCurrency } from "@/lib/format";
import type { Engagement } from "@/features/engagement/types";

export function EngagementHeader({ engagement }: { engagement: Engagement }) {
  return (
    <Box className="rounded-lg border border-slate-200/80 bg-white px-5 py-4">
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
        }}
      >
        <div className="min-w-0">
          <Typography variant="overline" className="block text-slate-500">
            Client
          </Typography>
          <Typography variant="h5" component="h1" className="text-slate-900">
            {engagement.clientName}
          </Typography>
          <Typography variant="body2" className="text-slate-600">
            {engagement.name} · Period ended {engagement.periodEnd}
          </Typography>
        </div>
        <Stack
          direction="row"
          spacing={3}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <div className="text-right">
            <Typography variant="caption" className="block text-slate-500">
              Status
            </Typography>
            <StatusChip status={{ kind: "engagement", value: engagement.status }} />
          </div>
          <div className="text-right">
            <Typography variant="caption" className="block text-slate-500">
              Materiality
            </Typography>
            <Typography variant="body1" className="font-mono font-semibold text-slate-900">
              {formatCurrency(engagement.materiality, engagement.currency)}
            </Typography>
          </div>
        </Stack>
      </Stack>
    </Box>
  );
}
