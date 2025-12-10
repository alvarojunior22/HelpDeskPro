
import bcrypt from "bcrypt";
import User from "../models/User";
import { connectDB } from "../db/db";


async function createUsers() {
  await connectDB();

  // Revisa si los usuarios ya existen
  const existingAdmin = await User.findOne({ email: "admin@example.com" });
  const existingClient = await User.findOne({ email: "client@example.com" });

  if (existingAdmin) console.log("El usuario admin ya existe");
  if (existingClient) console.log("El usuario client ya existe");

  // Crear admin si no existe
  if (!existingAdmin) {
    const hashedAdminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.create({
      name: "Administrador",
      email: "admin@example.com",
      password: hashedAdminPassword,
      role: "admin",
    });
    console.log("Usuario admin creado:", admin.email);
  }

  // Crear client si no existe
  if (!existingClient) {
    const hashedClientPassword = await bcrypt.hash("client123", 10);
    const client = await User.create({
      name: "Cliente de prueba",
      email: "client@example.com",
      password: hashedClientPassword,
      role: "client",
    });
    console.log("Usuario client creado:", client.email);
  }

  process.exit(0);
}

createUsers().catch(console.error);
