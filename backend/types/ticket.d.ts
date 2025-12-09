// types/ticket.d.ts
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface ITicket {
    _id?: string;
    title: string;
    description: string;

    createdBy: Types.ObjectId;
    assignedTo?: Types.ObjectId;

    status: TicketStatus;
    priority: TicketPriority;

    createdAt?: Date;
    updatedAt?: Date;
}

