"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/app/context/authContext";
import { useRouter } from "next/navigation";
import { getTickets, createTicket, TicketInput,  } from "@/app/services/tickets";
import { ITicket } from "@/backend/types/ticket";
import { Card } from "@/app/components/card";
import { Badge } from "@/app/components/badge";
import { Button } from "@/app/components/button";

export default function ClientDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [form, setForm] = useState<TicketInput>({
    title: "",
    description: "",
    priority: "low",
  });

  // Protección de rol
  useEffect(() => {
    if (loading) return; // ⬅ NO hacer nada hasta que termine de cargar

    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role !== "client") {
      router.push("/login");
    }
  }, [user, loading, router]);


  // Cargar tickets
  const loadTickets = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  useEffect(() => {
    if (user) loadTickets();
  }, [user]);

  // Crear ticket
  const handleCreate = async () => {
    if (!form.title || !form.description) return alert("Llena todos los campos");
    await createTicket(form);
    setForm({ title: "", description: "", priority: "low" });
    loadTickets();
    alert("Ticket creado correctamente");
  };

  if (loading || !user) return <p>Cargando...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Mis Tickets</h1>

      {/* Formulario de creación */}
      <Card className="mb-6">
        <h2 className="font-bold mb-2">Crear nuevo ticket</h2>
        <input
          className="border p-2 w-full mb-2"
          placeholder="Título"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <select
          className="border p-2 w-full mb-2"
          value={form.priority}
          onChange={(e) =>
            setForm({ ...form, priority: e.target.value as TicketInput["priority"] })
          }
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
        <Button onClick={handleCreate} variant="primary" size="md">
          Crear Ticket
        </Button>
      </Card>

      {/* Lista de tickets */}
      <div className="grid gap-4">
        {tickets.map((t) => (
          <Card key={t._id} className="p-4 flex flex-col gap-2">
            <h2 className="font-semibold">{t.title}</h2>
            <div className="flex gap-2 my-2">
              <Badge variant={t.status}>{t.status}</Badge>
              <Badge variant={t.priority}>{t.priority}</Badge>
            </div>
            <p>{t.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
