"use client";

import { useEffect, useMemo, useState } from "react";
import type { FloorData, GameDetails } from "../data";
import { listSelectableCategories } from "../categories/registry";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import { invalidSlotIndices, newPlayerId, reconcileSlots, restoreRoster, validRoster, validSetup, type Player, type Slot } from "../../lib/floor-setup";
import CategoryOptions from "../components/CategoryOptions";
import FloorButton from "../components/FloorButton";
import FloorPageLayout from "../components/FloorPageLayout";

const ROSTER_KEY = "the-floor-roster-v1";
const input = "rounded border border-cyan-400 bg-gray-900 px-3 py-2 text-white";

export default function Setup({ onCancel, onStart }: { onCancel: () => void; onStart: (game: GameDetails) => void }) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [tiles, setTiles] = useState(1);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState("");
  const { categories } = useCommunityCategories();
  const available = useMemo(() => listSelectableCategories(categories), [categories]);
  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(ROSTER_KEY) || "[]");
      setPlayers(restoreRoster(stored));
    } catch { /* Ignore malformed session data. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { try { sessionStorage.setItem(ROSTER_KEY, JSON.stringify(players)); } catch { /* Storage may be disabled. */ } } }, [players, ready]);
  const update = (id: string, change: Partial<Player>) => setPlayers(ps => ps.map(p => p.id === id ? { ...p, ...change } : p));
  const addPlayer = () => {
    if (!name.trim()) return;
    setPlayers([...players, { id: newPlayerId(players), name: name.trim() }]);
    setName("");
  };
  const makeSlots = () => {
    if (!validRoster(players, tiles)) { setError("Enter at least two uniquely named players and 1–100 tiles per player."); return; }
    const next = reconcileSlots(players, tiles, slots ?? []);
    setSlots(next); setAssigning(true); setError("");
  };
  const used = new Set(slots?.map(s => s.category).filter(Boolean));
  const invalid = slots ? invalidSlotIndices(slots, available.map(c => c.id)) : [];
  const canStart = !!slots && validSetup(players, tiles, slots, available.map(c => c.id));
  const fillRandom = () => {
    if (!slots) return;
    const unused = available.map(c => c.id).filter(id => !used.has(id));
    if (unused.length < slots.filter(s => !s.category).length) { setError("Not enough unused categories to fill all slots."); return; }
    for (let i = unused.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [unused[i], unused[j]] = [unused[j], unused[i]]; }
    setSlots(slots.map(s => s.category ? s : { ...s, category: unused.pop()! })); setError("");
  };
  const start = () => {
    if (!slots || players.length < 2) return;
    if (!validSetup(players, tiles, slots, available.map(c => c.id))) { setError("Every slot needs a different available category."); return; }
    const data: FloorData[] = slots.map(s => ({ playerId: s.playerId, person: players.find(p => p.id === s.playerId)!.name.trim(), category: s.category, hasPlayed: false, isStillInTheGame: true }));
    onStart({ data });
  };
  return <FloorPageLayout><div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-8 text-white">
    <h1 className="text-4xl font-bold">Game Setup</h1>
    <p>Roster is saved for this browser session. Choose the number of independent tiles each player starts with.</p>
    {!assigning || !slots ? <>
      <div className="flex flex-wrap items-end gap-2"><label className="flex flex-col gap-1">Player name<input className={input} placeholder="Type a name" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => { if (e.key === "Enter") addPlayer(); }} /></label><FloorButton disabled={!name.trim()} onClick={addPlayer}>Add player</FloorButton></div>
      <label>Tiles per Player <input className={`${input} w-24`} aria-label="Tiles per Player" type="number" min={1} max={100} value={tiles} onChange={e => setTiles(Number(e.target.value))} /></label>
      {players.map((p, i) => <div key={p.id} className="flex flex-wrap items-end gap-2"><label className="flex flex-col gap-1">Player {i + 1}<input className={input} value={p.name} onChange={e => update(p.id, { name: e.target.value })} /></label><FloorButton aria-label={`Remove ${p.name || `player ${i + 1}`}`} onClick={() => setPlayers(players.filter(x => x.id !== p.id))}>Remove</FloorButton></div>)}
      <FloorButton onClick={makeSlots}>Assign categories</FloorButton>
    </> : <>
      <p>Assign a different category to every tile, or fill unassigned tiles randomly. Review the floor order below before starting.</p>
      <p role="status">Unassigned or invalid slots: {invalid.length} of {slots.length}</p>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">{slots.map((s, i) => <label key={i} className="flex flex-col gap-1 rounded border border-white/30 p-3">Tile {i + 1}: {players.find(p => p.id === s.playerId)?.name}<select className={input} value={s.category} onChange={e => setSlots(slots.map((slot, j) => j === i ? { ...slot, category: e.target.value } : slot))}><option value="">Unassigned</option>{s.category && !available.some(c => c.id === s.category) && <option value={s.category}>Unavailable: {s.category}</option>}<CategoryOptions categories={available.filter(c => !used.has(c.id) || c.id === s.category)} stored={categories} /></select></label>)}</div>
      <div className="flex flex-wrap gap-2"><FloorButton onClick={() => setAssigning(false)}>Edit roster</FloorButton><FloorButton onClick={fillRandom}>Random fill unassigned</FloorButton><FloorButton disabled={!canStart} onClick={start}>Start game</FloorButton></div>
    </>}
    {error && <p role="alert" className="text-yellow-300">{error}</p>}
    <FloorButton onClick={onCancel}>Cancel</FloorButton>
  </div></FloorPageLayout>;
}
