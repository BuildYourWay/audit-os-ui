import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";

export default function AppLoading() {
  return (
    <Stack spacing={3} aria-busy="true" aria-live="polite">
      <div>
        <Skeleton variant="text" width={120} height={16} />
        <Skeleton variant="text" width={260} height={32} />
        <Skeleton variant="text" width={360} height={18} />
      </div>
      <Skeleton variant="rounded" height={160} />
      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
        <Skeleton variant="rounded" height={220} className="flex-1" />
        <Skeleton variant="rounded" height={220} className="flex-1" />
      </Stack>
    </Stack>
  );
}
