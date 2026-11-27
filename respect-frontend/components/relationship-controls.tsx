"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import type { Player, User } from "@/lib/types";
import { useSession } from "./session-provider";
import { Icon } from "./icon";

export function FollowButton({ player }: { player: Player }) {
  const { user, setUser, requireAuth, toast } = useSession();
  const [busy, setBusy] = useState(false);
  if (user?.id === player.id) return null;
  const following = !!user?.following.includes(player.id);
  async function toggle() {
    setBusy(true);
    try {
      setUser(await api<User>(`/users/${player.id}/follow`, { method: following ? "DELETE" : "POST" }));
      toast(following ? `Dejaste de seguir a ${player.name}.` : `Ahora sigues a ${player.name}.`);
    } catch (error) { toast((error as Error).message); }
    finally { setBusy(false); }
  }
  return <button className={`button ${following ? "outline" : "soft"}`} disabled={busy} aria-label={following ? `Dejar de seguir a ${player.name}` : `Seguir a ${player.name}`} onClick={() => requireAuth(() => void toggle())}><Icon name={following ? "check" : "follow"} size={17} />{busy ? "Guardando…" : following ? "Siguiendo" : "Seguir"}</button>;
}

export function ConnectButton({ player }: { player: Player }) {
  const { user, setUser, requireAuth, toast } = useSession();
  const [busy, setBusy] = useState(false);
  if (user?.id === player.id) return <span className="tag">Este es tu perfil</span>;
  if (user && (user.role === "admin" || user.account_type === "sponsor")) return null;
  const connected = !!user?.connections.includes(player.id);
  const incoming = !!user?.incoming_requests.includes(player.id);
  const outgoing = !!user?.outgoing_requests.includes(player.id);

  async function act(path: string, method: string, message: string) {
    setBusy(true);
    try { setUser(await api<User>(`/users/${player.id}/${path}`, { method })); toast(message); }
    catch (error) { toast((error as Error).message); }
    finally { setBusy(false); }
  }
  if (connected) return <div className="connection-accepted"><span><Icon name="check" size={14} /> Conectados</span><button className="text-link" disabled={busy} aria-label={`Desconectar de ${player.name}`} onClick={() => void act("connect", "DELETE", "Conexión eliminada. El seguimiento se conserva si sigues a este jugador.")}>Desconectar</button></div>;
  if (incoming) return <div className="connection-decisions"><button className="button soft" disabled={busy} aria-label={`Aceptar solicitud de ${player.name}`} onClick={() => void act("connect/accept", "POST", `Tú y ${player.name} están conectados.`)}><Icon name="check" size={16} /> Aceptar</button><button className="button outline" disabled={busy} aria-label={`Rechazar solicitud de ${player.name}`} onClick={() => void act("connect/reject", "POST", "Solicitud rechazada.")}><Icon name="close" size={16} /> Rechazar</button></div>;
  if (outgoing) return <button className="button outline" disabled={busy} aria-label={`Cancelar solicitud a ${player.name}`} onClick={() => void act("connect/request", "DELETE", "Solicitud cancelada.")}><Icon name="clock" size={16} /> Cancelar solicitud</button>;
  return <button className="button outline" disabled={busy} aria-label={`Conectar con ${player.name}`} onClick={() => requireAuth(() => void act("connect", "POST", `Solicitud enviada a ${player.name}.`))}><Icon name="plus" size={16} />{busy ? "Enviando…" : "Conectar"}</button>;
}

export function PlayerActions({ player }: { player: Player }) {
  return <div className="player-social-actions"><FollowButton player={player} /><ConnectButton player={player} /></div>;
}
