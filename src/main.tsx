import { part1 } from "./part1.tsx";
import { part1bb } from "./part1bb.tsx";
import { part1b } from "./part1b.tsx";
import { part1c } from "./part1c.tsx";
import { part2 } from "./part2.tsx";
import { part2bb } from "./part2bb.tsx";
import { part2b } from "./part2b.tsx";
import { part2c } from "./part2c.tsx";

const html = part1 + part1bb + part1b + part1c + part2 + part2bb + part2b +
  part2c;

// ===== SandStrike lobby + signaling server =====
// Matches are played peer-to-peer over WebRTC and run by the lobby creator's browser (the host). This server (HTTP + SQLite, no
// WebSockets) only does the non-real-time work: lobby discovery and heartbeat, the WebRTC handshake relay (signaling),
// STUN/TURN configuration, and storing finished-match results. It never sees a gameplay packet.
const LOBBY_LIVE_MS = 12000; // a lobby is listed while its host has polled within this window
const LOBBY_DEAD_MS = 90000; // ...and deleted after this long without a host
const SIG_TTL_MS = 120000;
const MAX_LOBBIES = 30;
const LID_RE = /^[a-z0-9]{4,12}$/;
const MAP_IDS = ["de_dune", "de_cobble"];

let sqliteRef: any = (globalThis as any).__SQLITE__ || null;
async function getDb(): Promise<any> {
  if (sqliteRef) return sqliteRef;
  const { createClient } = await import("@libsql/client");
  sqliteRef = createClient({ url: "file:sandstrike.db" });
  return sqliteRef;
}
// Every database call gets a deadline, so one hung call can never wedge a request.
const DB_TMO = 2500;
function tmo<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((res, rej) => {
    const t = setTimeout(() => rej(new Error("db timeout")), ms);
    p.then((v) => {
      clearTimeout(t);
      res(v);
    }, (e) => {
      clearTimeout(t);
      rej(e);
    });
  });
}
function guarded(db: any): any {
  return {
    batch: (s: any, m?: any) => tmo(Promise.resolve(db.batch(s, m)), DB_TMO),
    execute: (s: any) => tmo(Promise.resolve(db.execute(s)), DB_TMO),
  };
}
function objs(rs: any): any[] {
  const cols: string[] = rs.columns || [];
  return (rs.rows || []).map((r: any) => {
    const o: any = {};
    for (let i = 0; i < cols.length; i++) o[cols[i]] = r[i];
    return o;
  });
}
function num(v: any, d: number) {
  return typeof v === "number" && isFinite(v) ? v : d;
}
function ci(v: any, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, Math.floor(num(v, lo))));
}
function envGet(k: string): string {
  try {
    return String((globalThis as any).process?.env?.[k] || "");
  } catch (_e) {
    return "";
  }
}

// ===== database =====
let dbReady: Promise<any> | null = null;
async function regDb() {
  const db = guarded(await getDb());
  if (!dbReady) {
    dbReady = (async () => {
      await db.batch([
        "CREATE TABLE IF NOT EXISTS sd_lobbies(lid TEXT PRIMARY KEY, name TEXT, created INTEGER)",
        "CREATE TABLE IF NOT EXISTS sd_sig(id INTEGER PRIMARY KEY AUTOINCREMENT, lid TEXT, tto TEXT, frm TEXT, k TEXT, d TEXT, ts INTEGER)",
        "CREATE INDEX IF NOT EXISTS sd_sig_q ON sd_sig(lid,tto,id)",
        "CREATE TABLE IF NOT EXISTS sd_matches(id INTEGER PRIMARY KEY AUTOINCREMENT, lid TEXT, name TEXT, ts INTEGER, win INTEGER, sc0 INTEGER, sc1 INTEGER, js TEXT)",
      ], "write");
      // lobbies created by older versions lack these columns
      for (
        const col of [
          "owner TEXT",
          "hb INTEGER DEFAULT 0",
          "n INTEGER DEFAULT 0",
          "ph TEXT DEFAULT 'lobby'",
          "mp TEXT DEFAULT 'de_dune'",
        ]
      ) {
        try {
          await db.execute("ALTER TABLE sd_lobbies ADD COLUMN " + col);
        } catch (_e) { /* column already there */ }
      }
      cleanLegacy(db); // background, best effort
    })().catch((e: any) => {
      dbReady = null;
      throw e;
    });
  }
  await dbReady;
  return db;
}
// The old architecture kept per-lobby sd_players_/sd_game_/sd_events_ tables that were polled for real-time sync. Nothing uses them any more.
async function cleanLegacy(db: any) {
  try {
    const rs = objs(
      await db.execute("SELECT name FROM sqlite_master WHERE type='table'"),
    );
    for (const r of rs) {
      const n = String(r.name || "");
      if (/^sd_(players|game|events)_[a-z0-9]{4,12}$/.test(n)) {
        try {
          await db.execute("DROP TABLE IF EXISTS " + n);
        } catch (_e) { /* ignore */ }
      }
    }
  } catch (_e) { /* ignore */ }
}

// ===== STUN / TURN =====
// STUN is always included. For connections across symmetric NATs and strict firewalls a TURN relay is needed. Configure one of:
//   CF_TURN_KEY_ID + CF_TURN_API_TOKEN   (Cloudflare Realtime TURN: short-lived credentials are generated here)
//   TURN_URLS (comma separated) + TURN_USERNAME + TURN_CREDENTIAL   (any TURN server, e.g. coturn / Metered / Twilio)
// If nothing is configured, a public best-effort relay is added as a last resort.
const ICE_CACHE: { at: number; v: any[] | null } =
  ((globalThis as any).__SDICE__ ||= { at: 0, v: null });
async function iceConfig(): Promise<any[]> {
  if (ICE_CACHE.v && Date.now() - ICE_CACHE.at < 10 * 60 * 1000) {
    return ICE_CACHE.v;
  }
  const servers: any[] = [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    { urls: "stun:stun.cloudflare.com:3478" },
  ];
  let turn = false;
  const kid = envGet("CF_TURN_KEY_ID"), tok = envGet("CF_TURN_API_TOKEN");
  if (kid && tok) {
    try {
      const r = await tmo(
        fetch(
          "https://rtc.live.cloudflare.com/v1/turn/keys/" + kid +
            "/credentials/generate",
          {
            method: "POST",
            headers: {
              "Authorization": "Bearer " + tok,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ ttl: 6 * 3600 }),
          },
        ),
        4000,
      );
      if (r.ok) {
        const j: any = await r.json();
        const ice = j && j.iceServers;
        if (ice) {
          for (const s of (Array.isArray(ice) ? ice : [ice])) {
            if (s && s.urls) {
              servers.push(s);
              if (s.username) turn = true;
            }
          }
        }
      }
    } catch (_e) { /* fall through to the other options */ }
  }
  const tu = envGet("TURN_URLS");
  if (tu && envGet("TURN_USERNAME")) {
    servers.push({
      urls: tu.split(",").map((x) => x.trim()).filter((x) => x),
      username: envGet("TURN_USERNAME"),
      credential: envGet("TURN_CREDENTIAL"),
    });
    turn = true;
  }
  if (!turn) {
    servers.push({
      urls: [
        "turn:openrelay.metered.ca:80",
        "turn:openrelay.metered.ca:443",
        "turns:openrelay.metered.ca:443?transport=tcp",
      ],
      username: "openrelayproject",
      credential: "openrelayproject",
    });
  }
  ICE_CACHE.v = servers;
  ICE_CACHE.at = Date.now();
  return servers;
}

// ===== lobby registry =====
const LISTC: any =
  ((globalThis as any).__SDLIST__ ||= { at: 0, v: null, p: null });
function dropListCache() {
  LISTC.at = 0;
  LISTC.v = null;
}
async function listLobbiesRaw() {
  const db = await regDb();
  const now = Date.now();
  if (Math.random() < 0.2) {
    const dead = objs(
      await db.execute({
        sql: "SELECT lid FROM sd_lobbies WHERE COALESCE(hb,0)<? AND created<?",
        args: [now - LOBBY_DEAD_MS, now - LOBBY_DEAD_MS],
      }),
    );
    for (const r of dead) await dropLobby(db, String(r.lid));
    await db.execute({
      sql: "DELETE FROM sd_sig WHERE ts<?",
      args: [now - SIG_TTL_MS],
    });
  }
  const rows = objs(
    await db.execute({
      sql:
        "SELECT lid,name,n,ph,mp FROM sd_lobbies WHERE hb>? AND COALESCE(ph,'lobby')='lobby' ORDER BY created DESC LIMIT 40",
      args: [now - LOBBY_LIVE_MS],
    }),
  );
  return {
    ok: 1,
    lobbies: rows.filter((r: any) => LID_RE.test(String(r.lid))).map((
      r: any,
    ) => ({
      lid: String(r.lid),
      name: String(r.name || ""),
      n: Number(r.n || 0),
      ph: String(r.ph || "lobby"),
      map: MAP_IDS.includes(String(r.mp)) ? String(r.mp) : "de_dune",
    })),
  };
}
async function listLobbies() {
  if (LISTC.v && Date.now() - LISTC.at < 1500) return LISTC.v;
  if (!LISTC.p) {
    LISTC.p = listLobbiesRaw().then((v: any) => {
      LISTC.v = v;
      LISTC.at = Date.now();
      return v;
    }).finally(() => {
      LISTC.p = null;
    });
  }
  return await LISTC.p;
}
async function dropLobby(db: any, lid: string) {
  await db.execute({ sql: "DELETE FROM sd_lobbies WHERE lid=?", args: [lid] });
  await db.execute({ sql: "DELETE FROM sd_sig WHERE lid=?", args: [lid] });
  dropListCache();
}
async function createLobby(name: any, cid: any, map?: any) {
  const db = await regDb();
  const base = (String(name || "").replace(/[^\w \-\.!?']/g, "").trim().slice(
    0,
    20,
  ).trim()) || "Lobby";
  const owner = String(cid || "").slice(0, 40);
  if (!owner) return { err: "bad request" };
  const now = Date.now();
  // one hosted lobby per player
  const old = objs(
    await db.execute({
      sql: "SELECT lid FROM sd_lobbies WHERE owner=?",
      args: [owner],
    }),
  );
  for (const r of old) await dropLobby(db, String(r.lid));
  // a name already used by a live lobby gets " (1)", " (2)"... (case-insensitive)
  const taken = new Set(
    objs(
      await db.execute({
        sql: "SELECT name FROM sd_lobbies WHERE hb>?",
        args: [now - LOBBY_LIVE_MS],
      }),
    ).map((r) => String(r.name).toLowerCase()),
  );
  let nm = base;
  for (let i = 1; taken.has(nm.toLowerCase()); i++) nm = base + " (" + i + ")";
  const cnt = objs(
    await db.execute({
      sql: "SELECT count(*) AS c FROM sd_lobbies WHERE hb>?",
      args: [now - LOBBY_LIVE_MS],
    }),
  );
  if (Number((cnt[0] && cnt[0].c) || 0) >= MAX_LOBBIES) {
    return { err: "Too many lobbies - join one" };
  }
  let lid = "";
  for (let i = 0; i < 6; i++) {
    lid +=
      "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)];
  }
  await db.execute({
    sql:
      "INSERT INTO sd_lobbies(lid,name,created,owner,hb,n,ph,mp) VALUES(?,?,?,?,?,0,'lobby',?)",
    args: [
      lid,
      nm,
      now,
      owner,
      now,
      MAP_IDS.includes(String(map)) ? String(map) : "de_dune",
    ],
  });
  dropListCache();
  return { ok: 1, lid };
}
async function closeLobby(b: any) {
  const lid = String(b.lid || "");
  if (!LID_RE.test(lid)) return { ok: 1 };
  const db = await regDb();
  const ex = objs(
    await db.execute({
      sql: "SELECT owner FROM sd_lobbies WHERE lid=?",
      args: [lid],
    }),
  );
  if (ex.length && String(ex[0].owner || "") === String(b.cid || "")) {
    await dropLobby(db, lid);
    wake(lid + "|*");
  }
  return { ok: 1 };
}
async function saveResult(b: any) {
  const lid = String(b.lid || "");
  if (!LID_RE.test(lid)) return { ok: 1 };
  const db = await regDb();
  const ex = objs(
    await db.execute({
      sql: "SELECT owner,name FROM sd_lobbies WHERE lid=?",
      args: [lid],
    }),
  );
  if (!ex.length || String(ex[0].owner || "") !== String(b.cid || "")) {
    return { ok: 1 };
  }
  const sc = Array.isArray(b.sc) ? b.sc : [0, 0];
  const pl = (Array.isArray(b.pl) ? b.pl : []).slice(0, 10).map((p: any) =>
    Array.isArray(p)
      ? [
        String(p[0] || "").slice(0, 16),
        ci(p[1], 0, 1),
        ci(p[2], 0, 99),
        ci(p[3], 0, 99),
        ci(p[4], 0, 99),
      ]
      : []
  );
  await db.execute({
    sql:
      "INSERT INTO sd_matches(lid,name,ts,win,sc0,sc1,js) VALUES(?,?,?,?,?,?,?)",
    args: [
      lid,
      String(ex[0].name || ""),
      Date.now(),
      ci(b.win, -1, 1),
      ci(sc[0], 0, 99),
      ci(sc[1], 0, 99),
      JSON.stringify(pl),
    ],
  });
  await db.execute(
    "DELETE FROM sd_matches WHERE id NOT IN (SELECT id FROM sd_matches ORDER BY id DESC LIMIT 300)",
  );
  return { ok: 1 };
}

// ===== signaling: a tiny mailbox per (lobby, recipient). "H" is the lobby host; guests use random ids. =====
const WAITERS: Map<string, Array<() => void>> =
  ((globalThis as any).__SDW__ ||= new Map());
function wake(key: string) {
  const l = WAITERS.get(key);
  if (l) {
    WAITERS.delete(key);
    for (const f of l) f();
  }
}
function waitFor(key: string, ms: number): Promise<void> {
  return new Promise<void>((res) => {
    let l = WAITERS.get(key);
    if (!l) {
      l = [];
      WAITERS.set(key, l);
    }
    const f = () => {
      clearTimeout(t);
      res();
    };
    const t = setTimeout(() => {
      const cur = WAITERS.get(key);
      if (cur) {
        const i = cur.indexOf(f);
        if (i >= 0) cur.splice(i, 1);
        if (!cur.length) WAITERS.delete(key);
      }
      res();
    }, ms);
    l.push(f);
  });
}
async function sigSend(b: any) {
  const lid = String(b.lid || "");
  if (!LID_RE.test(lid)) return { err: "no lobby selected" };
  const from = String(b.from || "").slice(0, 24),
    to = String(b.to || "").slice(0, 24);
  const k = String(b.k || "").slice(0, 12);
  if (!from || !to || !k) return { err: "bad request" };
  const d = JSON.stringify(b.d === undefined ? null : b.d);
  if (d.length > 16000) return { err: "too large" };
  const db = await regDb();
  const ex = objs(
    await db.execute({
      sql: "SELECT lid FROM sd_lobbies WHERE lid=?",
      args: [lid],
    }),
  );
  if (!ex.length) return { err: "closed" };
  await db.execute({
    sql: "INSERT INTO sd_sig(lid,tto,frm,k,d,ts) VALUES(?,?,?,?,?,?)",
    args: [lid, to, from, k, d, Date.now()],
  });
  wake(lid + "|" + to);
  return { ok: 1 };
}
async function sigPoll(b: any) {
  const lid = String(b.lid || "");
  if (!LID_RE.test(lid)) return { err: "no lobby selected" };
  const me = String(b.me || "").slice(0, 24);
  if (!me) return { err: "bad request" };
  const since = ci(b.since, 0, 2147483647);
  const wait = Math.max(0, Math.min(3500, num(b.wait, 0)));
  const db = await regDb();
  const row = objs(
    await db.execute({
      sql: "SELECT owner FROM sd_lobbies WHERE lid=?",
      args: [lid],
    }),
  );
  if (!row.length) return { err: "closed" };
  if (me === "H") {
    // the host's poll doubles as the lobby heartbeat
    if (String(row[0].owner || "") !== String(b.cid || "")) {
      return { err: "forbidden" };
    }
    await db.execute({
      sql: "UPDATE sd_lobbies SET hb=?,n=?,ph=? WHERE lid=?",
      args: [
        Date.now(),
        ci(b.n, 0, 10),
        ["lobby", "freeze", "live", "end"].includes(String(b.ph))
          ? String(b.ph)
          : "lobby",
        lid,
      ],
    });
    dropListCache();
  }
  const t0 = Date.now();
  for (;;) {
    const rows = objs(
      await db.execute({
        sql:
          "SELECT id,frm,k,d FROM sd_sig WHERE lid=? AND tto=? AND id>? ORDER BY id LIMIT 60",
        args: [lid, me, since],
      }),
    );
    const left = wait - (Date.now() - t0);
    if (rows.length || left <= 0) {
      let last = since;
      const msgs = rows.map((r: any) => {
        last = Math.max(last, Number(r.id));
        let d: any = null;
        try {
          d = JSON.parse(String(r.d));
        } catch (_e) { /* keep null */ }
        return { i: Number(r.id), frm: String(r.frm), k: String(r.k), d };
      });
      return { ok: 1, msgs, last };
    }
    await waitFor(lid + "|" + me, Math.min(600, left));
  }
}

async function routeLobby(body: any) {
  const a = body && body.a;
  if (a === "lobbies") return await listLobbies();
  if (a === "create") return await createLobby(body.name, body.cid, body.map);
  if (a === "cfg") return { ok: 1, ice: await iceConfig() };
  if (a === "sig") return await sigSend(body);
  if (a === "poll") return await sigPoll(body);
  if (a === "close") return await closeLobby(body);
  if (a === "result") return await saveResult(body);
  if (a === "join" || a === "sync" || a === "leave") {
    return { err: "SandStrike was updated - reload the page" };
  }
  return { err: "bad request" };
}

const TRANSIENT_OUT =
  /http|fetch|network|timeout|timed out|busy|locked|stream|unavailable|429|50\d|reset/i;

let iconCache: Uint8Array | null = null;
async function serveIcon(): Promise<Response> {
  try {
    if (!iconCache) {
      const r = await fetch("https://i.ibb.co/qYyj8G1r/Sand-Strike.png", {
        headers: { "User-Agent": "Mozilla/5.0" },
      });
      if (!r.ok) throw new Error("icon " + r.status);
      iconCache = new Uint8Array(await r.arrayBuffer());
    }
    return new Response(iconCache, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (_e) {
    return new Response("", { status: 404 });
  }
}

export default async function (req: Request): Promise<Response> {
  {
    const u = new URL(req.url);
    if (
      req.method === "GET" &&
      (u.searchParams.has("icon") || u.pathname.endsWith("/favicon.ico"))
    ) {
      return await serveIcon();
    }
  }
  if (req.method === "POST") {
    let out: any;
    let status = 200;
    try {
      const body = JSON.parse(await req.text());
      out = await routeLobby(body);
    } catch (e) {
      const msg = String((e && (e as any).message) || e);
      out = { err: msg };
      if (TRANSIENT_OUT.test(msg)) status = 503;
    }
    return new Response(JSON.stringify(out), {
      status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
        "Retry-After": "1",
      },
    });
  }
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
