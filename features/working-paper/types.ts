export type ConclusionStatus = "pending" | "accepted" | "flagged";

export type WorkingPaperLine = {
  label: string;
  previousYear: number;
  currentYear: number;
};

export type EvidenceFile = {
  id: string;
  name: string;
  size: number;
  uploadedAt: number;
};

export type WorkingPaperSeed = {
  procedureId: string;
  lines: WorkingPaperLine[];
};

export type WorkingPaper = {
  procedureId: string;
  lines: WorkingPaperLine[];
  conclusion: ConclusionStatus;
  evidence: EvidenceFile[];
  updatedAt: number;
};
