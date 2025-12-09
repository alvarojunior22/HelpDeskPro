import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "@/backend/db/db";
import Ticket from "@/backend/models/ticket";
import { requireAuth } from "@/backend/middlewares/auth";
import { requireRole } from "@/backend/middlewares/rol";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    
    await connectDB();

    try {
        const user = requireAuth(req);

        // --------------------------
        // CREATE TICKET
        // --------------------------
        if (req.method === "POST") {
            
            requireRole(user, "client");

            const ticket = await Ticket.create({
                ...req.body,
                createdBy: user.id
            });

            return res.status(201).json(ticket);
        }

        // --------------------------
        // LIST TICKETS
        // --------------------------
        if (req.method === "GET") {
            
            let query = {};

            if (user.role === "client") {
                query = { createdBy: user.id };
            }

            const tickets = await Ticket.find(query)
                .populate("createdBy")
                .populate("assignedTo");

            return res.status(200).json(tickets);
        }

        return res.status(405).end();

    } catch (err: any) {
        return res.status(400).json({ error: err.message });
    }
}
