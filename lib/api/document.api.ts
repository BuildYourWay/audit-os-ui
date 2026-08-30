import type { DocumentRequest, MissingDocument } from "@/features/documents/types";
import { delay } from "./_client";

const documentRequestsSeed: DocumentRequest[] = [
  { id: "dr-1", title: "Trial balance (TB) — signed", status: "accepted", due: "Apr 10" },
  { id: "dr-2", title: "Revenue accounting policy memo", status: "uploaded", due: "Apr 18" },
  { id: "dr-3", title: "Related party confirmations", status: "not_uploaded", due: "Apr 20" },
  { id: "dr-4", title: "Subsequent events representation", status: "not_uploaded", due: "Apr 24" },
];

const missingDocumentsSeed: MissingDocument[] = [
  {
    id: "md-1",
    clientName: "ABC Pvt Ltd",
    engagement: "Statutory audit FY 2024–25",
    document: "Bank confirmations — closing balances",
    requestedOn: "Apr 14",
  },
  {
    id: "md-2",
    clientName: "GreenLeaf Foods Pvt Ltd",
    engagement: "Tax audit",
    document: "Form 26AS reconciliation",
    requestedOn: "Apr 15",
  },
  {
    id: "md-3",
    clientName: "Northwind Logistics LLP",
    engagement: "Statutory audit FY 2024–25",
    document: "Fixed asset register (FY end)",
    requestedOn: "Apr 16",
  },
];

export async function getDocuments(_engagementId?: string): Promise<DocumentRequest[]> {
  await delay();
  return documentRequestsSeed.map((d) => ({ ...d }));
}

export async function getMissingDocuments(clientName?: string): Promise<MissingDocument[]> {
  await delay();
  return missingDocumentsSeed
    .filter((d) => (clientName ? d.clientName === clientName : true))
    .map((d) => ({ ...d }));
}
