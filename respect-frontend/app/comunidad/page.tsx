"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { GAMES, type Player, type Post, type User } from "@/lib/types";
import { useSession } from "@/components/session-provider";
import { Composer, PostCard } from "@/components/posts";
import { Avatar, Empty, ErrorMessage, Loading } from "@/components/ui";
import { Icon } from "@/components/icon";
import { PlayerActions } from "@/components/relationship-controls";
import { ConnectionRequests } from "@/components/connection-requests";

type Section = "home" | "explore" | "requests";
type Audience = "all" | "following" | "connections";

export default function CommunityPage() {
  const { user, ready, setUser, requireAuth, openAuth, toast } = useSession();
  const [section, setSection] = useState<Section | null>(null);
  const [audience, setAudience] = useState<Audience>("all");
  const [posts, setPosts] = useState<Post[]>([]); const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true); const [directoryLoading, setDirectoryLoading] = useState(true);
  const [error, setError] = useState(""); const [directoryError, setDirectoryError] = useState("");
  const [game, setGame] = useState(""); const [query, setQuery] = useState(""); const [version, setVersion] = useState(0);
  const active = section ?? (user ? "home" : "explore");
  const networkKey = [user?.following.join(","), user?.connections.join(",")].join("|");
  const requestsKey = [user?.incoming_requests.join(","), user?.outgoing_requests.join(",")].join("|");
  const params = new URLSearchParams({ feed: active === "home" ? "home" : audience });
  if (active === "explore" && game) params.set("game", game);
  if (active === "explore" && query.trim()) params.set("q", query.trim());
  const path = `/posts?${params.toString()}`;

  useEffect(() => {
    if (!ready) return;
    let current = true;
    setDirectoryLoading(true); setDirectoryError("");
    void api<Player[]>("/users").then(value => { if (current) setPlayers(value); }).catch(error => { if (current) setDirectoryError(error.message); }).finally(() => { if (current) setDirectoryLoading(false); });
    return () => { current = false; };
  }, [ready, user?.id, requestsKey, version]);

  useEffect(() => {
    if (!ready) return;
    if (active === "requests" || (active === "home" && !user)) { setPosts([]); setLoading(false); return; }
    let current = true;
    setLoading(true); setError("");
    const timer = setTimeout(() => {
      void api<Post[]>(path).then(value => { if (current) setPosts(value); }).catch(error => { if (current) setError(error.message); }).finally(() => { if (current) setLoading(false); });
    }, active === "explore" && query.trim() ? 200 : 0);
    return () => { current = false; clearTimeout(timer); };
  }, [ready, user?.id, path, networkKey, version, active]);

  const received = players.filter(player => user?.incoming_requests.includes(player.id)).length;
  const canConnect = !user || (user.account_type === "player" && user.role === "player");
  const recommendations = players.filter(player => player.id !== user?.id && !user?.connections.includes(player.id) && !user?.following.includes(player.id)).slice(0, 3);
  async function refresh() {
    if (user) {
      try { setUser(await api<User>("/auth/me")); }
      catch (error) { toast((error as Error).message); }
    }
    setVersion(value => value + 1);
  }
  function chooseAudience(value: Audience) {
    if (value !== "all") requireAuth(() => setAudience(value));
    else setAudience(value);
  }
  function updatePost(updated: Post) { setPosts(previous => previous.map(post => post.id === updated.id ? updated : post)); }

  return <main id="contenido" className="container page-content community-page">
    <div className="page-heading"><div><span className="eyebrow">RESPECT+ / COMUNIDAD</span><h1>Tu gente. <span className="muted-text">Tu próxima conversación.</span></h1><p>Un inicio para tu red y un espacio para descubrir el resto de la comunidad.</p></div></div>
    <nav className="community-sections" aria-label="Secciones de comunidad">
      <button aria-label="Inicio" aria-current={active === "home" ? "page" : undefined} onClick={() => setSection("home")}><Icon name="home" size={23} /><span><strong>Inicio</strong><small>Seguidos y conexiones</small></span></button>
      <button aria-label="Explorar" aria-current={active === "explore" ? "page" : undefined} onClick={() => setSection("explore")}><Icon name="search" size={23} /><span><strong>Explorar</strong><small>Toda la comunidad</small></span></button>
      {canConnect && <button aria-label="Solicitudes" aria-current={active === "requests" ? "page" : undefined} onClick={() => setSection("requests")}><Icon name="users" size={23} /><span><strong>Solicitudes {received > 0 && <span className="social-count">{received}</span>}</strong><small>Conecta cuando tú decidas</small></span></button>}
    </nav>
    <div className="feed-layout">
      <aside className="feed-left"><div className="panel mini-profile"><div className="mini-profile-cover" /><Avatar player={user || { name: "R+", color: "#c1515d" }} /><h3>{user?.name || "Tu próximo nivel"}</h3><p>{user?.headline || "Empieza con una buena conexión."}</p><div><span>Siguiendo</span><strong>{user?.following.length || 0}</strong></div><div><span>Conexiones</span><strong>{user?.connections.length || 0}</strong></div><Link href={user ? user.account_type === "sponsor" ? user.profile_href : "/perfil" : "/jugadores"} className="text-link">{user ? "Ver mi perfil" : "Explorar jugadores"}</Link></div><div className="community-code"><Icon name="shield" size={24} /><h4>Conecta con respeto.</h4><p>Seguir te acerca a sus publicaciones. Conectar requiere que ambos acepten formar parte de su red.</p></div></aside>
      <section className="feed-main" aria-label={active === "home" ? "Publicaciones de inicio" : active === "explore" ? "Explorar publicaciones" : "Gestionar conexiones"}>
        {active === "requests" ? directoryLoading ? <Loading /> : directoryError ? <ErrorMessage message={directoryError} retry={refresh} /> : <ConnectionRequests players={players} /> : <>
          <div className="social-section-heading"><div><h2>{active === "home" ? "Tu inicio" : "Explorar la comunidad"}</h2><p>{active === "home" ? "Las publicaciones de quienes sigues, tus conexiones y las tuyas." : "Descubre nuevas personas, juegos y conversaciones."}</p></div><button className="icon-button" aria-label="Actualizar publicaciones" onClick={() => void refresh()}><Icon name="refresh" size={20} /></button></div>
          {active === "home" && !user && ready ? <div className="panel social-empty"><Icon name="home" size={34} /><h3>Un inicio con tu gente.</h3><p>Inicia sesión para ver las publicaciones de tus seguidos y conexiones.</p><button className="button primary" onClick={() => openAuth("login")}>Iniciar sesión</button><button className="button outline" onClick={() => setSection("explore")}>Explorar la comunidad</button></div> : <>
            <Composer onCreated={() => setVersion(value => value + 1)} />
            {active === "explore" && <div className="panel community-discovery"><div className="feed-filter"><label className="search-field"><Icon name="search" size={19} /><input aria-label="Buscar publicaciones" placeholder="Busca una conversación o un logro" value={query} onChange={event => setQuery(event.target.value)} /></label><select aria-label="Filtrar publicaciones por juego" value={game} onChange={event => setGame(event.target.value)}><option value="">Todos los juegos</option><option>General</option>{GAMES.map(value => <option key={value}>{value}</option>)}</select></div><fieldset className="audience-filter"><legend>Mostrar publicaciones</legend>{([["all", "Todo"], ["following", "Seguidos"], ["connections", "Conexiones"]] as const).map(([value, label]) => <button key={value} aria-pressed={audience === value} onClick={() => chooseAudience(value)}>{value === "following" && <Icon name="follow" size={16} />}{value === "connections" && <Icon name="users" size={16} />}{label}</button>)}</fieldset><p>{audience === "following" ? "Solo publicaciones de los jugadores que sigues." : audience === "connections" ? "Solo publicaciones de tus conexiones aceptadas." : "Publicaciones de jugadores, equipos y empresas de toda la comunidad."}</p></div>}
            {!ready || loading ? <Loading /> : error ? <ErrorMessage message={error} retry={refresh} /> : posts.length ? posts.map(post => <PostCard key={post.id} post={post} onUpdated={updatePost} />) : <div className="panel"><Empty title={active === "home" ? "Tu inicio está por llenarse de historias." : "No hay publicaciones en esta búsqueda."} text={active === "home" ? "Sigue a jugadores o acepta una solicitud para ver sus publicaciones aquí. También puedes compartir la tuya." : "Prueba otro juego, cambia los filtros o descubre nuevas personas."} />{active === "home" && <button className="button outline" onClick={() => setSection("explore")}><Icon name="search" size={17} /> Explorar la comunidad</button>}</div>}
          </>}
        </>}
      </section>
      <aside className="feed-right"><div className="panel recommended"><span className="eyebrow">DESCUBRE NUEVAS PERSONAS</span><h3>Talento en tu radar</h3>{directoryError ? <p className="muted">No pudimos cargar las recomendaciones.</p> : recommendations.length ? recommendations.map(player => <article className="social-recommendation" key={player.id}><Link href={player.profile_href} className="recommended-identity"><Avatar player={player} small /><span><strong>{player.name}</strong><small>{player.game || "Jugador de Respect+"}</small></span></Link><PlayerActions player={player} /></article>) : <p className="muted">Explora los perfiles y encuentra nuevas conexiones.</p>}<Link href="/jugadores" className="text-link">Descubrir jugadores</Link></div><Link href="/torneos" className="feed-arena"><Icon name="trophy" size={30} /><span className="eyebrow">DA EL SIGUIENTE PASO</span><h3>El lobby está listo.<br />Solo faltas tú.</h3><span className="text-link">Explorar torneos</span></Link></aside>
    </div>
  </main>;
}
