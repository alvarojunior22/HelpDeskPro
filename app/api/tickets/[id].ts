import type { NextApiRequest, NextApiResponse } from "next";
import {connectDB} from "@/backend/db/db";
import Ticket from "@/backend/models/ticket";
import { requireAuth } from "@/backend/middlewares/auth";
import { requireRole } from "@/backend/middlewares/rol";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    
    await connectDB();

    try {
        const user = requireAuth(req);
        const { id } = req.query;

        // GET DETAIL
        if (req.method === "GET") {
            const ticket = await Ticket.findById(id)
                .populate("createdBy")
                .populate("assignedTo");

            return res.status(200).json(ticket);
        }

        // UPDATE ticket
        if (req.method === "PATCH") {
            
            requireRole(user, "admin");

            const updated = await Ticket.findByIdAndUpdate(id, req.body, {
                new: true
            });

            return res.status(200).json(updated);
        }

        return res.status(405).end();

    } catch (err: any) {
        return res.status(400).json({ error: err.message });
    }
}
