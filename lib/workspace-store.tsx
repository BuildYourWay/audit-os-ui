"use client";

import * as React from "react";
import type { AuditSectionSlug, ChatMessage, ProcedureStatus } from "@/features/section/types";
import type {
  ConclusionStatus,
  EvidenceFile,
  WorkingPaper,
  WorkingPaperLine,
} from "@/features/working-paper/types";
import type { DocumentStatus } from "@/features/documents/types";
import type { ReviewComment, ReviewStatus } from "@/features/reviews/types";

/**
 * Client-side overlay store. Holds **deltas** layered on top of API responses
 * (edits, status changes, comments, AI chat history). Persisted to localStorage
 * so the demo feels "real" even without a backend.
 *
 * It deliberately knows nothing about mock data — the per-feature hooks supply
 * seed values when actions need them.
 */

type SectionKey = `${string}:${AuditSectionSlug}`;
type ProcedureKey = `${string}:${AuditSectionSlug}:${string}`;

type DocumentOverlay = { status: DocumentStatus; fileName?: string };
type ReviewOverlay = { status: ReviewStatus; comments: ReviewComment[] };

export type WorkspaceState = {
  hydrated: boolean;
  workingPapers: Record<ProcedureKey, WorkingPaper>;
  procedureStatus: Record<ProcedureKey, ProcedureStatus>;
  selectedProcedure: Record<SectionKey, string>;
  documents: Record<string, DocumentOverlay>;
  reviews: Record<string, ReviewOverlay>;
  aiChats: Record<SectionKey, ChatMessage[]>;
};

const STORAGE_KEY = "auditflow:workspace:v1";
const sectionKey = (engagementId: string, section: AuditSectionSlug): SectionKey =>
  `${engagementId}:${section}` as SectionKey;
const procedureKey = (
  engagementId: string,
  section: AuditSectionSlug,
  procedureId: string,
): ProcedureKey => `${engagementId}:${section}:${procedureId}` as ProcedureKey;

const defaultState: WorkspaceState = {
  hydrated: false,
  workingPapers: {},
  procedureStatus: {},
  selectedProcedure: {},
  documents: {},
  reviews: {},
  aiChats: {},
};

type Action =
  | { type: "hydrate"; payload: WorkspaceState }
  | {
      type: "selectProcedure";
      engagementId: string;
      section: AuditSectionSlug;
      procedureId: string;
    }
  | {
      type: "updateLine";
      key: ProcedureKey;
      seedLines: WorkingPaperLine[];
      procedureId: string;
      index: number;
      field: "previousYear" | "currentYear";
      value: number;
    }
  | {
      type: "setConclusion";
      key: ProcedureKey;
      seedLines: WorkingPaperLine[];
      procedureId: string;
      conclusion: ConclusionStatus;
    }
  | {
      type: "attachEvidence";
      key: ProcedureKey;
      seedLines: WorkingPaperLine[];
      procedureId: string;
      file: EvidenceFile;
    }
  | { type: "setDocumentStatus"; id: string; status: DocumentStatus; fileName?: string }
  | { type: "setReviewStatus"; id: string; seedComments: ReviewComment[]; status: ReviewStatus }
  | { type: "addReviewComment"; id: string; seedComments: ReviewComment[]; comment: ReviewComment }
  | { type: "addChatMessage"; key: SectionKey; message: ChatMessage }
  | { type: "resolveChatMessage"; key: SectionKey; id: string; text: string };

function ensureWorkingPaper(
  state: WorkspaceState["workingPapers"],
  key: ProcedureKey,
  procedureId: string,
  seedLines: WorkingPaperLine[],
): WorkingPaper {
  if (state[key]) return state[key];
  return {
    procedureId,
    lines: seedLines.map((l) => ({ ...l })),
    conclusion: "pending",
    evidence: [],
    updatedAt: Date.now(),
  };
}

function reducer(state: WorkspaceState, action: Action): WorkspaceState {
  switch (action.type) {
    case "hydrate":
      return { ...action.payload, hydrated: true };
    case "selectProcedure":
      return {
        ...state,
        selectedProcedure: {
          ...state.selectedProcedure,
          [sectionKey(action.engagementId, action.section)]: action.procedureId,
        },
      };
    case "updateLine": {
      const current = ensureWorkingPaper(
        state.workingPapers,
        action.key,
        action.procedureId,
        action.seedLines,
      );
      const nextLines = current.lines.map((l, i) =>
        i === action.index ? { ...l, [action.field]: action.value } : l,
      );
      return {
        ...state,
        workingPapers: {
          ...state.workingPapers,
          [action.key]: { ...current, lines: nextLines, updatedAt: Date.now() },
        },
      };
    }
    case "setConclusion": {
      const current = ensureWorkingPaper(
        state.workingPapers,
        action.key,
        action.procedureId,
        action.seedLines,
      );
      const nextProcedureStatus: ProcedureStatus =
        action.conclusion === "accepted"
          ? "cleared"
          : action.conclusion === "flagged"
            ? "in_progress"
            : "open";
      return {
        ...state,
        workingPapers: {
          ...state.workingPapers,
          [action.key]: { ...current, conclusion: action.conclusion, updatedAt: Date.now() },
        },
        procedureStatus: {
          ...state.procedureStatus,
          [action.key]: nextProcedureStatus,
        },
      };
    }
    case "attachEvidence": {
      const current = ensureWorkingPaper(
        state.workingPapers,
        action.key,
        action.procedureId,
        action.seedLines,
      );
      return {
        ...state,
        workingPapers: {
          ...state.workingPapers,
          [action.key]: {
            ...current,
            evidence: [...current.evidence, action.file],
            updatedAt: Date.now(),
          },
        },
      };
    }
    case "setDocumentStatus":
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.id]: { status: action.status, fileName: action.fileName },
        },
      };
    case "setReviewStatus": {
      const existing =
        state.reviews[action.id] ??
        ({ status: "pending" as ReviewStatus, comments: action.seedComments.map((c) => ({ ...c })) });
      return {
        ...state,
        reviews: {
          ...state.reviews,
          [action.id]: { ...existing, status: action.status },
        },
      };
    }
    case "addReviewComment": {
      const existing =
        state.reviews[action.id] ??
        ({ status: "pending" as ReviewStatus, comments: action.seedComments.map((c) => ({ ...c })) });
      return {
        ...state,
        reviews: {
          ...state.reviews,
          [action.id]: { ...existing, comments: [...existing.comments, action.comment] },
        },
      };
    }
    case "addChatMessage": {
      const list = state.aiChats[action.key] ?? [];
      return {
        ...state,
        aiChats: { ...state.aiChats, [action.key]: [...list, action.message] },
      };
    }
    case "resolveChatMessage": {
      const list = state.aiChats[action.key] ?? [];
      return {
        ...state,
        aiChats: {
          ...state.aiChats,
          [action.key]: list.map((m) =>
            m.id === action.id ? { ...m, text: action.text, pending: false } : m,
          ),
        },
      };
    }
    default:
      return state;
  }
}

type WorkspaceContextValue = {
  state: WorkspaceState;
  selectProcedure: (engagementId: string, section: AuditSectionSlug, procedureId: string) => void;
  getSelectedProcedureId: (
    engagementId: string,
    section: AuditSectionSlug,
    fallback: string,
  ) => string;
  getProcedureStatusOverlay: (
    engagementId: string,
    section: AuditSectionSlug,
    procedureId: string,
  ) => ProcedureStatus | undefined;
  getWorkingPaperOverlay: (
    engagementId: string,
    section: AuditSectionSlug,
    procedureId: string,
  ) => WorkingPaper | undefined;
  updateWorkingPaperLine: (
    engagementId: string,
    section: AuditSectionSlug,
    procedureId: string,
    seedLines: WorkingPaperLine[],
    index: number,
    field: "previousYear" | "currentYear",
    value: number,
  ) => void;
  setWorkingPaperConclusion: (
    engagementId: string,
    section: AuditSectionSlug,
    procedureId: string,
    seedLines: WorkingPaperLine[],
    conclusion: ConclusionStatus,
  ) => void;
  attachWorkingPaperEvidence: (
    engagementId: string,
    section: AuditSectionSlug,
    procedureId: string,
    seedLines: WorkingPaperLine[],
    file: { name: string; size: number },
  ) => void;
  getDocumentOverlay: (id: string) => DocumentOverlay | undefined;
  setDocumentStatus: (id: string, status: DocumentStatus, fileName?: string) => void;
  getReviewOverlay: (id: string) => ReviewOverlay | undefined;
  setReviewStatus: (id: string, seedComments: ReviewComment[], status: ReviewStatus) => void;
  addReviewComment: (id: string, seedComments: ReviewComment[], body: string) => void;
  getChat: (engagementId: string, section: AuditSectionSlug) => ChatMessage[];
  sendAiMessage: (engagementId: string, section: AuditSectionSlug, prompt: string) => void;
};

const WorkspaceContext = React.createContext<WorkspaceContextValue | null>(null);

function loadFromStorage(): WorkspaceState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    return { ...defaultState, ...parsed, hydrated: true };
  } catch {
    return null;
  }
}

function persist(state: WorkspaceState) {
  if (typeof window === "undefined") return;
  try {
    const { hydrated: _hydrated, ...rest } = state;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  } catch {}
}

function fakeAiReply(prompt: string): string {
  const cleaned = prompt.trim().toLowerCase();
  if (cleaned.includes("variance") || cleaned.includes("explain")) {
    return "The current-year movement is broadly consistent with disclosed volume growth. Recommended next step: targeted cut-off testing on top transactions near period end and reconcile credit notes to the returns register.";
  }
  if (cleaned.includes("missing") || cleaned.includes("documents")) {
    return "Outstanding items for this section: bank confirmations (closing balances), Form 26AS reconciliation, and the fixed asset register at FY end. Send a reminder to the client contact.";
  }
  if (cleaned.includes("risk")) {
    return "Key risks here: revenue cut-off near period end, related-party transactions, and management override of controls. Suggest expanding sample size for credit notes by 20%.";
  }
  return "Draft note: balances move directionally with management commentary. Cross-check against TB lead schedule, and document the analytical procedure in the working paper conclusion.";
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, defaultState);

  React.useEffect(() => {
    const loaded = loadFromStorage();
    dispatch({ type: "hydrate", payload: loaded ?? { ...defaultState, hydrated: true } });
  }, []);

  React.useEffect(() => {
    if (!state.hydrated) return;
    persist(state);
  }, [state]);

  const value = React.useMemo<WorkspaceContextValue>(() => {
    return {
      state,
      selectProcedure: (engagementId, section, procedureId) =>
        dispatch({ type: "selectProcedure", engagementId, section, procedureId }),
      getSelectedProcedureId: (engagementId, section, fallback) =>
        state.selectedProcedure[sectionKey(engagementId, section)] ?? fallback,
      getProcedureStatusOverlay: (engagementId, section, procedureId) =>
        state.procedureStatus[procedureKey(engagementId, section, procedureId)],
      getWorkingPaperOverlay: (engagementId, section, procedureId) =>
        state.workingPapers[procedureKey(engagementId, section, procedureId)],
      updateWorkingPaperLine: (
        engagementId,
        section,
        procedureId,
        seedLines,
        index,
        field,
        value,
      ) =>
        dispatch({
          type: "updateLine",
          key: procedureKey(engagementId, section, procedureId),
          procedureId,
          seedLines,
          index,
          field,
          value,
        }),
      setWorkingPaperConclusion: (
        engagementId,
        section,
        procedureId,
        seedLines,
        conclusion,
      ) =>
        dispatch({
          type: "setConclusion",
          key: procedureKey(engagementId, section, procedureId),
          procedureId,
          seedLines,
          conclusion,
        }),
      attachWorkingPaperEvidence: (
        engagementId,
        section,
        procedureId,
        seedLines,
        file,
      ) => {
        const key = procedureKey(engagementId, section, procedureId);
        dispatch({
          type: "attachEvidence",
          key,
          procedureId,
          seedLines,
          file: {
            id: `${key}:${Date.now()}`,
            name: file.name,
            size: file.size,
            uploadedAt: Date.now(),
          },
        });
      },
      getDocumentOverlay: (id) => state.documents[id],
      setDocumentStatus: (id, status, fileName) =>
        dispatch({ type: "setDocumentStatus", id, status, fileName }),
      getReviewOverlay: (id) => state.reviews[id],
      setReviewStatus: (id, seedComments, status) =>
        dispatch({ type: "setReviewStatus", id, seedComments, status }),
      addReviewComment: (id, seedComments, body) => {
        const comment: ReviewComment = {
          id: `${id}-c-${Date.now()}`,
          author: "You",
          when: "Just now",
          body,
        };
        dispatch({ type: "addReviewComment", id, seedComments, comment });
      },
      getChat: (engagementId, section) => state.aiChats[sectionKey(engagementId, section)] ?? [],
      sendAiMessage: (engagementId, section, prompt) => {
        const key = sectionKey(engagementId, section);
        const userId = `u-${Date.now()}`;
        const aiId = `a-${Date.now() + 1}`;
        dispatch({
          type: "addChatMessage",
          key,
          message: { id: userId, role: "user", text: prompt, ts: Date.now() },
        });
        dispatch({
          type: "addChatMessage",
          key,
          message: { id: aiId, role: "assistant", text: "", ts: Date.now(), pending: true },
        });
        const reply = fakeAiReply(prompt);
        const replyDelay = 700 + Math.random() * 600;
        window.setTimeout(() => {
          dispatch({ type: "resolveChatMessage", key, id: aiId, text: reply });
        }, replyDelay);
      },
    };
  }, [state]);

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = React.useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within <WorkspaceProvider>");
  return ctx;
}
