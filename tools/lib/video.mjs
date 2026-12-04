// Load one video folder: scenes.yaml, audio, words, timing.
import fs from "node:fs";
import path from "node:path";
import { P, readYaml, readJson, ffprobeDuration } from "./core.mjs";
import { buildTiming, syntheticWords } from "./timing.mjs";

export function loadVideo(dir) {
  const doc = readYaml(path.join(dir, "scenes.yaml"));
  if (!doc?.scenes?.length) throw new Error(`${path.basename(dir)}/scenes.yaml has no scenes`);
  // the folder number is the video's number; scenes.yaml's `id` (written by Claude) can be stale
  const name = path.basename(dir);
  const num = /^\d{3}/.exec(name)?.[0];
  const meta = { ...(doc.video ?? {}), ...(num ? { id: num } : {}) };
  // the same goes for the topic: the backlog topic this folder was created from wins over scenes.yaml's `topic`
  if (num) {
    const backlog = readYaml(path.join(P.topics, "backlog.yaml"), []) ?? [];
    const own = Array.isArray(backlog) ? backlog.find((t) => String(t.video ?? "") === num) : null;
    if (own?.id) meta.topic = own.id;
  }
  return { dir, name, meta, scenes: doc.scenes };
}

export const AUDIO_EXT = [".wav", ".mp3", ".m4a", ".flac", ".ogg"];
/** The single narration file used for timing and the build (made by transcribe). */
export function narrationFile(dir) {
  const f = path.join(dir, "audio", "narration-full.wav");
  return fs.existsSync(f) ? f : null;
}
/** Raw audio files the user dropped in audio/ (Gemini chunks or one file). */
export function rawAudioFiles(dir) {
  const a = path.join(dir, "audio");
  if (!fs.existsSync(a)) return [];
  return fs
    .readdirSync(a)
    // Shorts' own recordings (short-1.wav …) are separate from the main narration
    .filter((f) => AUDIO_EXT.includes(path.extname(f).toLowerCase()) && f !== "narration-full.wav" && !f.startsWith("_") && !/^short-\d+\./i.test(f))
    .sort((x, y) => x.localeCompare(y, undefined, { numeric: true }))
    .map((f) => path.join(a, f));
}

/** Timing from real audio if transcribed, else a ~150 wpm draft. */
export function videoTiming(v, { allowDraft = true } = {}) {
  const wordsFile = path.join(v.dir, "audio", "words.json");
  const audio = narrationFile(v.dir);
  if (audio && fs.existsSync(wordsFile)) {
    const words = readJson(wordsFile);
    const timing = buildTiming(v.scenes, words, ffprobeDuration(audio));
    return { timing, audio, draft: false };
  }
  if (!allowDraft) throw new Error("No transcribed audio yet. Put the narration in audio/ and run `npm run transcribe -- <id>`.");
  const { words, duration } = syntheticWords(v.scenes);
  return { timing: buildTiming(v.scenes, words, duration), audio: null, draft: true };
}
