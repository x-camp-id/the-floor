import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

const env = vi.hoisted(() => ({ effects: [] as Array<() => void | (() => void)>, muted: false }));
vi.mock("react", () => ({ useRef: (value: unknown) => ({ current: value }), useEffect: (fn: () => void) => { env.effects.push(fn); } }));
vi.mock("../app/hooks/useSound", () => ({ useSound: () => ({ playSound: vi.fn(), preloadSounds: vi.fn(), stopAllSounds: vi.fn() }) }));
vi.mock("../app/projector/sound-output", () => ({ useSoundMuted: () => [env.muted] }));
vi.mock("../app/projector/sfx", () => ({ playFanfare: vi.fn(), stopSfx: vi.fn() }));
import { emitSound, emitSoundAndWait, useSoundHost } from "../app/projector/sound-bus";
import { stopSfx } from "../app/projector/sfx";

class FakeAudio {
 static all: FakeAudio[] = [];
 loop = false; volume = 1; paused = true; currentTime = 0; onended: (() => void) | null = null;
 constructor(public src: string) { FakeAudio.all.push(this); }
 play() { this.paused = false; return Promise.resolve(); }
 pause() { this.paused = true; }
}
class Channel {
 static all: Channel[] = [];
 static sent: Array<{cue?: string; id?: string; done?: string}> = [];
 onmessage: ((e: {data: {cue: string}}) => void) | null = null;
 constructor(public name: string) { Channel.all.push(this); }
 postMessage(data: {cue: string; id?: string; done?: string}) { Channel.sent.push(data); for (const c of Channel.all) if (c !== this && c.name === this.name) c.onmessage?.({data}); }
 close() { Channel.all = Channel.all.filter(c => c !== this); }
}
let store: Map<string, string>;
function host() { env.effects = []; useSoundHost(true); return env.effects.map(fn => fn()).filter(Boolean) as Array<() => void>; }
function track(name: string) { return FakeAudio.all.find(a => a.src.includes(name))!; }
beforeEach(() => {
 vi.useFakeTimers(); env.muted = false; FakeAudio.all = []; Channel.all = []; Channel.sent = []; store = new Map();
 vi.stubGlobal("window", new EventTarget());
 vi.stubGlobal("Audio", FakeAudio); vi.stubGlobal("BroadcastChannel", Channel);
 vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
describe("audio host", () => {
 it("raises only duel music and pauses it for a song preview", () => {
  const clean = host(); vi.advanceTimersByTime(1000); expect(track("main").volume).toBeCloseTo(0.4);
  emitSound("music-duel"); vi.advanceTimersByTime(1500); expect(track("duel").volume).toBeCloseTo(1.0);
  emitSound("music-preview-on"); vi.advanceTimersByTime(1000); expect(track("duel").paused).toBe(true);
  emitSound("music-preview-off"); vi.advanceTimersByTime(1500); expect(track("duel").volume).toBeCloseTo(1.0); clean.forEach(f => f());
 });
 it("fades all orphaned tracks after rapid transitions", () => {
  const clean = host(); emitSound("music-duel"); vi.advanceTimersByTime(150); emitSound("music-main"); vi.advanceTimersByTime(1000);
  expect(track("duel").paused).toBe(true); expect(track("main").paused).toBe(false); clean.forEach(f => f());
 });
 it("restores duel and preview state when the output host changes", () => {
  const clean = host(); emitSound("music-duel"); emitSound("music-preview-on"); clean.forEach(f => f()); FakeAudio.all = [];
  const clean2 = host(); vi.advanceTimersByTime(1000); expect(track("duel").paused).toBe(true);
  emitSound("music-preview-off"); vi.advanceTimersByTime(1000); expect(track("duel").paused).toBe(false); clean2.forEach(f => f());
 });
 it("stops synthesized effects and tracks on mute", () => {
  env.muted = true; const clean = host(); expect(stopSfx).toHaveBeenCalled(); expect(FakeAudio.all.every(a => a.paused)).toBe(true); clean.forEach(f => f());
 });
});

describe("synchronized cues", () => {
 it("waits for both playback acknowledgement and the minimum", async () => {
  const promise = emitSoundAndWait("countdown", 4000, 7000); let done = false;
  promise.then(() => { done = true; });
  const id = Channel.sent.find(m => m.cue === "countdown")!.id!;
  const responder = new Channel("the-floor-sound");
  responder.postMessage({cue: "", done: id});
  vi.advanceTimersByTime(3999); await Promise.resolve(); expect(done).toBe(false);
  vi.advanceTimersByTime(1); await promise; expect(done).toBe(true); responder.close();
 });
 it("does not hang without an audio host", async () => {
  const promise = emitSoundAndWait("correct-ding", 1000, 4000);
  vi.advanceTimersByTime(4000); await expect(promise).resolves.toBeUndefined();
 });
});
