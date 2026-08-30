export type EngagementStatus = "Planning" | "Fieldwork" | "Review" | "Reporting";

export type Engagement = {
  id: string;
  clientName: string;
  name: string;
  periodEnd: string;
  status: EngagementStatus;
  materiality: number;
  currency: string;
};

export type Client = {
  id: string;
  name: string;
  country: string;
  engagementsActive: number;
  engagementId?: string;
};
