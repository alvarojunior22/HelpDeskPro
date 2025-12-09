import type { NextApiRequest, NextApiResponse } from "next";
import {connectDB} from "@/backend/db/db";
import Comment from "@/backend/models/comment";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    
    await connectDB();

    try {
        const { ticketId } = req.query;

        const comments = await Comment
            .find({ ticketId })
            .populate("author");

        return res.status(200).json(comments);

    } catch (err: any) {
        return res.status(400).json({ error: err.message });
    }
}
