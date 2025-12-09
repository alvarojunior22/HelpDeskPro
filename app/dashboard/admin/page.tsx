"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/app/context/authContext";
import { useRouter } from "next/navigation";
import { getTickets, updateTicket } from "@/app/services/tickets";
import { ITicket } from "@/backend/types/ticket";
import { getCommentsByTicket } from "@/app/services/comments";
import { Card } from "@/app/components/card";
import { Badge } from "@/app/components/badge";
import { Button } from "@/app/components/button";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [selected, setSelected] = useState<ITicket | null>(null);
  const [comments, setComments] = useState<any[]>([]);

  // Protección rol admin
  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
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

  const loadComments = async (ticketId: string) => {
    const data = await getCommentsByTicket(ticketId);
    setComments(data);
  };

  const selectTicket = (ticket: ITicket) => {
    setSelected(ticket);
    loadComments(ticket._id!);
  };

  const changeStatus = async (status: string) => {
    if (!selected) return;
    await updateTicket(selected._id!, { status });
    loadTickets();
    loadComments(selected._id!);
  };

  if (loading || !user) return <p>Cargando...</p>;

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      {/* Lista de tickets */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Todos los Tickets</h1>
        <div className="space-y-4">
          {tickets.map((t) => (
            <Card
              key={t._id}
              className="cursor-pointer hover:bg-gray-50 p-4"
              onClick={() => selectTicket(t)}
            >
              <h2 className="font-bold">{t.title}</h2>
              <div className="flex gap-2 my-2">
                <Badge variant={t.status}>{t.status}</Badge>
                <Badge variant={t.priority}>{t.priority}</Badge>
              </div>
              <Button variant="secondary" size="sm" onClick={() => selectTicket(t)}>
                Ver Detalle
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Detalle del ticket seleccionado */}
      <div>
        {selected ? (
          <Card className="p-4">
            <h2 className="text-2xl font-bold mb-3">{selected.title}</h2>
            <p className="mb-3">{selected.description}</p>

            <h3 className="font-semibold mb-2">Cambiar Estado</h3>
            <div className="flex gap-2 mb-4">
              {["open", "in_progress", "resolved", "closed"].map((s) => (
                <Button
                  key={s}
                  variant={s === "closed" ? "danger" : "primary"}
                  size="sm"
                  onClick={() => changeStatus(s)}
                >
                  {s}
                </Button>
              ))}
            </div>

            <h3 className="font-semibold mb-2">Comentarios</h3>
            <div className="space-y-2">
              {comments.map((c) => (
                <Card key={c._id}>{c.message}</Card>
              ))}
            </div>
          </Card>
        ) : (
          <p className="text-gray-500">Selecciona un ticket para ver detalles</p>
        )}
      </div>
    </div>
  );
}
