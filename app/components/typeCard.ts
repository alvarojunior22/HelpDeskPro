export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface TicketSummary {
  _id: string;
  title: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string; // O Date
  assignedTo?: { name: string; _id: string }; // Solo si es agente
}
