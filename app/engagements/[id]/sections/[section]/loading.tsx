import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";

export default function SectionLoading() {
  return (
    <Stack spacing={2} aria-busy="true" aria-live="polite">
      <Skeleton variant="text" width={220} height={18} />
      <Skeleton variant="text" width={260} height={28} />
      <Box
        className="grid gap-4"
        sx={{ gridTemplateColumns: { xs: "1fr", lg: "280px minmax(0, 1fr) 320px" } }}
      >
        <Skeleton variant="rounded" height={520} />
        <Skeleton variant="rounded" height={520} />
        <Skeleton variant="rounded" height={520} />
      </Box>
    </Stack>
  );
}
