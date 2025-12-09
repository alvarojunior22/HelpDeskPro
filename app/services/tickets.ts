import api from "./api";

export interface TicketInput {
    title: string;
    description: string;
    priority: "low" | "medium" | "high";
}

export const getTickets = async () => {
    const res = await api.get("/tickets");
    return res.data;
};

export const getTicketById = async (id: string) => {
    const res = await api.get(`/tickets/${id}`);
    return res.data;
};

export const createTicket = async (data: TicketInput) => {
    const res = await api.post("/tickets", data);
    return res.data;
};

export const updateTicket = async (id: string, data: any) => {
    const res = await api.patch(`/tickets/${id}`, data);
    return res.data;
};
