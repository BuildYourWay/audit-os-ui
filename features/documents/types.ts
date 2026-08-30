export type DocumentStatus = "not_uploaded" | "uploaded" | "accepted";

export type DocumentRequest = {
  id: string;
  title: string;
  status: DocumentStatus;
  due: string;
  fileName?: string;
};

export type MissingDocument = {
  id: string;
  clientName: string;
  engagement: string;
  document: string;
  requestedOn: string;
};
