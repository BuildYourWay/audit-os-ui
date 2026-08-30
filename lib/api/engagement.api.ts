import type { Client, Engagement } from "@/features/engagement/types";
import { delay } from "./_client";

export const PRIMARY_ENGAGEMENT_ID = "eng-001";

const engagementsSeed: Engagement[] = [
  {
    id: PRIMARY_ENGAGEMENT_ID,
    clientName: "ABC Pvt Ltd",
    name: "Statutory audit FY 2024–25",
    periodEnd: "31 Mar 2025",
    status: "Fieldwork",
    materiality: 2_500_000,
    currency: "INR",
  },
  {
    id: "eng-002",
    clientName: "Northwind Logistics LLP",
    name: "Statutory audit FY 2024–25",
    periodEnd: "31 Mar 2025",
    status: "Review",
    materiality: 1_200_000,
    currency: "INR",
  },
  {
    id: "eng-003",
    clientName: "GreenLeaf Foods Pvt Ltd",
    name: "Tax audit",
    periodEnd: "31 Mar 2025",
    status: "Planning",
    materiality: 800_000,
    currency: "INR",
  },
];

const clientsSeed: Client[] = [
  { id: "c1", name: "ABC Pvt Ltd", country: "India", engagementsActive: 1, engagementId: "eng-001" },
  {
    id: "c2",
    name: "Northwind Logistics LLP",
    country: "India",
    engagementsActive: 1,
    engagementId: "eng-002",
  },
  {
    id: "c3",
    name: "GreenLeaf Foods Pvt Ltd",
    country: "India",
    engagementsActive: 1,
    engagementId: "eng-003",
  },
  { id: "c4", name: "Silverline Services Ltd", country: "India", engagementsActive: 0 },
];

export async function getEngagements(): Promise<Engagement[]> {
  await delay();
  return engagementsSeed.map((e) => ({ ...e }));
}

export async function getEngagement(id: string): Promise<Engagement | null> {
  await delay();
  return engagementsSeed.find((e) => e.id === id) ?? null;
}

export async function getClients(): Promise<Client[]> {
  await delay();
  return clientsSeed.map((c) => ({ ...c }));
}
