"use client";

import * as React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { useWorkspace } from "@/lib/workspace-store";
import { useAiChat } from "@/features/section/hooks/useAiChat";
import type { AuditSectionSlug } from "@/features/section/types";

const SUGGESTIONS = [
  "Explain variance",
  "What is missing?",
  "Identify key risks",
  "Draft a conclusion note",
];

export function AiAssistantPanel({
  engagementId,
  section,
  contextLabel,
}: {
  engagementId: string;
  section: AuditSectionSlug;
  contextLabel: string;
}) {
  const { state } = useWorkspace();
  const { messages, isThinking, send } = useAiChat(engagementId, section);
  const [draft, setDraft] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const lastMessagePending = messages[messages.length - 1]?.pending ?? false;

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, lastMessagePending]);

  const submit = (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    send(trimmed);
    setDraft("");
  };

  return (
    <Paper
      variant="outlined"
      className="flex h-full min-h-[520px] flex-col border-slate-200/80 bg-slate-50/60 p-4"
    >
      <Stack direction="row" spacing={1} className="mb-1" sx={{ alignItems: "center" }}>
        <SmartToyRoundedIcon fontSize="small" className="text-slate-600" />
        <Typography variant="subtitle2" className="text-slate-800">
          Assistant
        </Typography>
        {isThinking ? <CircularProgress size={12} className="ml-1 text-slate-400" /> : null}
      </Stack>
      <Typography variant="caption" className="mb-3 block text-slate-500">
        Context: {contextLabel}
      </Typography>

      <Paper variant="outlined" className="mb-3 flex-1 overflow-hidden border-slate-200 bg-white">
        <div ref={scrollRef} className="h-full max-h-[280px] space-y-2 overflow-y-auto p-3">
          {!state.hydrated ? (
            <Stack spacing={1}>
              <Skeleton variant="rounded" height={36} />
              <Skeleton variant="rounded" height={48} />
            </Stack>
          ) : messages.length === 0 ? (
            <div className="space-y-2">
              <Typography variant="body2" className="text-slate-700">
                Ask anything about this working paper, or try a suggested prompt below.
              </Typography>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
                <li>Explain variance against prior year.</li>
                <li>Surface missing documents linked to this section.</li>
                <li>Suggest cut-off testing samples near period end.</li>
              </ul>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[92%] rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                  m.role === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {m.pending ? (
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <CircularProgress size={12} className="text-slate-400" />
                    <span>Thinking…</span>
                  </span>
                ) : (
                  m.text
                )}
              </div>
            ))
          )}
        </div>
      </Paper>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }} className="mb-2">
        {SUGGESTIONS.map((s) => (
          <Chip
            key={s}
            label={s}
            size="small"
            variant="outlined"
            onClick={() => submit(s)}
            className="cursor-pointer border-slate-300 bg-white text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100"
          />
        ))}
      </Stack>

      <TextField
        fullWidth
        multiline
        minRows={2}
        size="small"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit(draft);
          }
        }}
        placeholder="Ask a question — Enter to send, Shift+Enter for newline"
        className="bg-white"
      />
      <Button
        variant="contained"
        className="mt-2"
        fullWidth
        onClick={() => submit(draft)}
        disabled={!draft.trim() || isThinking}
        startIcon={<SendRoundedIcon fontSize="small" />}
      >
        {isThinking ? "Generating…" : "Send"}
      </Button>
    </Paper>
  );
}
