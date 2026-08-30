"use client";

import { useWorkspace } from "@/lib/workspace-store";
import type { AuditSectionSlug, ChatMessage } from "@/features/section/types";

export function useAiChat(engagementId: string, section: AuditSectionSlug) {
  const { getChat, sendAiMessage } = useWorkspace();
  const messages: ChatMessage[] = getChat(engagementId, section);
  return {
    messages,
    isThinking: messages.some((m) => m.role === "assistant" && m.pending),
    send: (prompt: string) => sendAiMessage(engagementId, section, prompt),
  };
}
