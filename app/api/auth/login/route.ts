import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/backend/db/db";
import User from "@/backend/models/User";
import { createToken } from "@/backend/utils/jwt";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    console.log("📩 Email recibido:", email);
    console.log("🔍 Buscando usuario...");

    const user = await User.findOne({ email });

    console.log("👤 Usuario encontrado:", user);

    if (!user) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 400 }
      );
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Contraseña incorrecta" },
        { status: 400 }
      );
    }

    // 👇 Usuario seguro que coincide con tu AuthContext
    const safeUser = {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = createToken({
      id: user._id,
      role: user.role,
    });

    return NextResponse.json({ user: safeUser, token }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
