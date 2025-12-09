import api from "./api";

export interface CommentInput {
    ticketId: string;
    message: string;
}

export const getCommentsByTicket = async (ticketId: string) => {
    const res = await api.get(`/comments/${ticketId}`);
    return res.data;
};

export const createComment = async (data: CommentInput) => {
    const res = await api.post("/comments", data);
    return res.data;
};
