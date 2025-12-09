import type { NextApiRequest, NextApiResponse } from "next";
import {connectDB} from "@/backend/db/db";
import Comment from "@/backend/models/comment";
import { requireAuth } from "@/backend/middlewares/auth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    
    await connectDB();

    try {
        const user = requireAuth(req);

        if (req.method === "POST") {
            
            const comment = await Comment.create({
                ticketId: req.body.ticketId,
                author: user.id,
                message: req.body.message
            });

            return res.status(201).json(comment);
        }

        return res.status(405).end();

    } catch (err: any) {
        return res.status(400).json({ error: err.message });
    }
}
