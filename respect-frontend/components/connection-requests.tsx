"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import type { Player, User } from "@/lib/types";
import { useSession } from "./session-provider";
import { ConnectButton } from "./relationship-controls";
import { Avatar, Empty } from "./ui";
import { Icon } from "./icon";

export function ConnectionRequests({ players }: { players: Player[] }) {
  const { user, setUser, openAuth, toast } = useSession();
  const [busy, setBusy] = useState(false);
  if (!user) return <div className="panel social-empty"><h2>Tu red empieza con una conexión.</h2><p>Inicia sesión para recibir y gestionar solicitudes.</p><button className="button primary" onClick={() => openAuth("login")}>Iniciar sesión</button></div>;
  if (user.role === "admin" || user.account_type === "sponsor") return null;
  const incoming = players.filter(player => user.incoming_requests.includes(player.id));
  const outgoing = players.filter(player => user.outgoing_requests.includes(player.id));
  async function refresh() {
    setBusy(true);
    try { setUser(await api<User>("/auth/me")); }
    catch (error) { toast((error as Error).message); }
    finally { setBusy(false); }
  }
  function row(player: Player) {
    return <div className="connection-request-row" key={player.id}><Link href={player.profile_href} className="recommended-identity"><Avatar player={player} small /><span><strong>{player.name}</strong><small>@{player.username}</small></span></Link><ConnectButton player={player} /></div>;
  }
  return <section className="panel connection-requests" aria-label="Solicitudes de conexión">
    <div className="social-section-heading"><div><span className="eyebrow">TU RED, A TU RITMO</span><h2>Solicitudes de conexión</h2></div><button className="button outline" disabled={busy} onClick={() => void refresh()}><Icon name="refresh" size={17} />{busy ? "Actualizando…" : "Actualizar solicitudes"}</button></div>
    <p>La conexión se confirma cuando la otra persona acepta. Puedes seguir a un jugador sin enviarle una solicitud.</p>
    <h3>Recibidas <span className="social-count">{incoming.length}</span></h3>
    {incoming.length ? incoming.map(row) : <Empty title="No tienes solicitudes recibidas." text="Las nuevas invitaciones aparecerán aquí." />}
    <h3>Enviadas <span className="social-count">{outgoing.length}</span></h3>
    {outgoing.length ? outgoing.map(row) : <p className="muted">No tienes solicitudes enviadas pendientes.</p>}
  </section>;
}
