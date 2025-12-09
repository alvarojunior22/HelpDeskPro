// backend/middleware/auth.ts
import jwt from "jsonwebtoken";

interface TokenPayload {
    id: string;
    role: "client" | "admin";
}

export function requireAuth(req: any) {
    
    const header = req.headers.authorization;

    if (!header) {
        throw new Error("No estás autenticado");
    }

    const token = header.replace("Bearer ", "");

    const user = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;

    return user;
}
