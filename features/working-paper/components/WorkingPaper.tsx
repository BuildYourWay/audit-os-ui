"use client";

import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import { ApiError } from "@/components/ui/ApiError";
import { formatBytes, formatCurrency } from "@/lib/format";
import { useProcedures } from "@/features/section/hooks/useProcedures";
import { useWorkingPaper } from "@/features/working-paper/hooks/useWorkingPaper";
import { useProcedureInsights } from "@/features/insights/hooks/useProcedureInsights";
import { InsightPanel } from "@/features/insights/components/InsightPanel";
import { useWorkspace } from "@/lib/workspace-store";
import type { AuditSectionSlug } from "@/features/section/types";

function variancePct(py: number, cy: number) {
  if (py === 0) return cy === 0 ? 0 : 100;
  return ((cy - py) / py) * 100;
}

function varianceTone(absPct: number) {
  if (absPct > 20)
    return "border border-rose-200 bg-rose-50 text-rose-700";
  if (absPct >= 10)
    return "border border-amber-200 bg-amber-50 text-amber-800";
  return "border border-emerald-200 bg-emerald-50 text-emerald-700";
}

function parseAmount(value: string): number {
  const cleaned = value.replace(/[^0-9.-]/g, "");
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function WorkingPaper({
  engagementId,
  section,
  title,
  currency,
}: {
  engagementId: string;
  section: AuditSectionSlug;
  title: string;
  currency: string;
}) {
  const { state } = useWorkspace();
  const { selectedId, selected, loading: proceduresLoading } = useProcedures(
    engagementId,
    section,
  );
  const { data, loading, error, refetch, updateLine, setConclusion, attachEvidence } =
    useWorkingPaper(engagementId, section, selectedId);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const insights = useProcedureInsights({
    engagementId,
    section,
    procedureId: selected?.id,
    lines: data?.lines,
    evidence: data?.evidence,
    conclusion: data?.conclusion,
    procedureStatus: selected?.status,
  });

  const showSkeleton = !state.hydrated || proceduresLoading || loading;

  if (error) {
    return (
      <Card className="flex h-full min-h-[520px] flex-col border-slate-200/80">
        <CardContent>
          <ApiError error={error} onRetry={refetch} />
        </CardContent>
      </Card>
    );
  }

  if (showSkeleton || !data) {
    return (
      <Card className="flex h-full min-h-[520px] flex-col border-slate-200/80">
        <CardContent className="flex flex-1 flex-col gap-3 pb-4">
          <Skeleton variant="text" width={220} height={24} />
          <Skeleton variant="rounded" height={160} />
          <Skeleton variant="rounded" height={120} />
          <Skeleton variant="rounded" height={100} />
        </CardContent>
      </Card>
    );
  }

  if (!selected) {
    return (
      <Card className="flex h-full min-h-[520px] flex-col border-slate-200/80">
        <CardContent className="flex flex-1 items-center justify-center text-center text-sm text-slate-600">
          Select a procedure to view its working paper.
        </CardContent>
      </Card>
    );
  }

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => attachEvidence({ name: file.name, size: file.size }));
  };

  const conclusionAlert =
    data.conclusion === "accepted" ? (
      <Alert
        icon={<CheckCircleRoundedIcon fontSize="small" />}
        severity="success"
        variant="outlined"
        className="rounded-lg"
      >
        Marked as accepted — procedure cleared.
      </Alert>
    ) : data.conclusion === "flagged" ? (
      <Alert
        icon={<FlagRoundedIcon fontSize="small" />}
        severity="warning"
        variant="outlined"
        className="rounded-lg"
      >
        Flagged for investigation — back to in progress.
      </Alert>
    ) : null;

  return (
    <Card className="flex h-full min-h-[520px] flex-col border-slate-200/80">
      <CardContent className="flex flex-1 flex-col gap-4 pb-4">
        <div>
          <Typography variant="subtitle1" className="font-semibold text-slate-900">
            {title}
          </Typography>
          <Typography variant="caption" className="text-slate-500">
            {selected.ref} · {selected.title}
          </Typography>
        </div>

        {conclusionAlert}

        <InsightPanel insights={insights} />

        <Table size="small" className="overflow-hidden rounded-lg border border-slate-200/80">
          <TableHead>
            <TableRow className="bg-slate-50">
              <TableCell>Line item</TableCell>
              <TableCell align="right">Previous year</TableCell>
              <TableCell align="right">Current year</TableCell>
              <TableCell align="right">Variance</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.lines.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-sm text-slate-500">
                  No line items for this section.
                </TableCell>
              </TableRow>
            ) : (
              data.lines.map((row, index) => {
                const v = row.currentYear - row.previousYear;
                const pct = variancePct(row.previousYear, row.currentYear);
                return (
                  <TableRow
                    key={`${row.label}-${index}`}
                    className="transition-colors duration-150 hover:bg-slate-50/60"
                  >
                    <TableCell className="text-slate-800">{row.label}</TableCell>
                    <TableCell align="right">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={row.previousYear}
                        onChange={(e) =>
                          updateLine(index, "previousYear", parseAmount(e.target.value))
                        }
                        className="w-28 rounded-md border border-transparent bg-transparent px-2 py-1 text-right font-mono text-sm text-slate-900 transition-colors duration-150 hover:border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none"
                        aria-label={`Previous year for ${row.label}`}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={row.currentYear}
                        onChange={(e) =>
                          updateLine(index, "currentYear", parseAmount(e.target.value))
                        }
                        className="w-28 rounded-md border border-transparent bg-transparent px-2 py-1 text-right font-mono text-sm text-slate-900 transition-colors duration-150 hover:border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none"
                        aria-label={`Current year for ${row.label}`}
                      />
                    </TableCell>
                    <TableCell align="right" className="font-mono text-sm">
                      <span
                        className={[
                          "inline-flex items-center rounded-md px-1.5 py-0.5 transition-colors duration-150",
                          varianceTone(Math.abs(pct)),
                        ].join(" ")}
                      >
                        {formatCurrency(v, currency)} ({pct >= 0 ? "+" : ""}
                        {pct.toFixed(1)}%)
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        <Paper variant="outlined" className="border-dashed border-slate-200 bg-slate-50/50 p-4">
          <Stack direction="row" spacing={1} className="mb-2" sx={{ alignItems: "center" }}>
            <CloudUploadRoundedIcon fontSize="small" className="text-slate-500" />
            <Typography variant="subtitle2" className="text-slate-800">
              Evidence
            </Typography>
          </Stack>
          <Typography variant="body2" className="mb-3 text-slate-600">
            Attach supporting documents to this procedure. Files are kept locally for this demo.
          </Typography>

          {data.evidence.length > 0 ? (
            <Stack spacing={1} className="mb-3">
              {data.evidence.map((f) => (
                <Stack
                  key={f.id}
                  direction="row"
                  spacing={1}
                  className="rounded-md border border-slate-200 bg-white px-3 py-1.5"
                  sx={{ alignItems: "center" }}
                >
                  <AttachFileRoundedIcon fontSize="small" className="text-slate-500" />
                  <div className="min-w-0 flex-1">
                    <Typography variant="body2" className="truncate text-slate-800">
                      {f.name}
                    </Typography>
                    <Typography variant="caption" className="text-slate-500">
                      {formatBytes(f.size)}
                    </Typography>
                  </div>
                  <IconButton
                    size="small"
                    aria-label={`Remove ${f.name}`}
                    disabled
                    className="text-slate-400"
                  >
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          ) : null}

          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
            aria-label="Upload evidence files"
          />
          <Button
            variant="outlined"
            size="small"
            className="border-slate-300 text-slate-800 transition-colors duration-150"
            onClick={() => fileInputRef.current?.click()}
            startIcon={<CloudUploadRoundedIcon fontSize="small" />}
          >
            Choose files
          </Button>
        </Paper>

        <Paper variant="outlined" className="border-slate-200 bg-white p-4">
          <Typography variant="subtitle2" className="mb-1 text-slate-800">
            AI-generated explanation (draft)
          </Typography>
          <Typography variant="body2" className="text-slate-700">
            Current-year balances are higher than prior year across sampled streams. The movement is
            directionally consistent with volume growth disclosed in management commentary.
            Recommended next step: targeted cut-off procedures on transactions above performance
            materiality.
          </Typography>
        </Paper>

        <Stack direction="row" spacing={2} className="mt-auto pt-2" sx={{ alignItems: "stretch" }}>
          <Button
            variant={data.conclusion === "accepted" ? "contained" : "outlined"}
            color="success"
            className="flex-1 transition-colors duration-150"
            startIcon={<CheckCircleRoundedIcon />}
            onClick={() => setConclusion("accepted")}
          >
            Accept
          </Button>
          <Button
            variant={data.conclusion === "flagged" ? "contained" : "outlined"}
            color="warning"
            className="flex-1 transition-colors duration-150"
            startIcon={<FlagRoundedIcon />}
            onClick={() => setConclusion("flagged")}
          >
            Needs investigation
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
