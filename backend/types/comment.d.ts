// types/comment.d.ts
export interface IComment {
    _id?: string;
    ticketId: type.ObjectId;
    author: type.ObjectId;
    message: string;
    createdAt?: Date;
}
