import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcrypt";
import { connectDB } from "@/backend/db/db";
import User from "@/backend/models/User";
import { createToken } from "@/backend/utils/jwt";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    if (req.method !== "POST")
        return res.status(405).json({ error: "Método no permitido" });

    try {
        await connectDB();

        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "Usuario no encontrado" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ error: "Contraseña incorrecta" });

        const token = createToken({
            id: user._id,
            role: user.role
        });

        return res.status(200).json({ user, token });

    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
