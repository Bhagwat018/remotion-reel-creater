import { FieldKey } from "./tokens";

export interface ShotSpec {
  id: string;
  startFrame: number;
  endFrame: number;
  field: FieldKey;
  archetype: string;
  camera: "push-in" | "pan-drift" | "whip" | "punch-in";
  sfx: string;
}

export const SHOTS: ShotSpec[] = [
  { id: "s1", startFrame: 0, endFrame: 73, field: "butter", archetype: "giant-number-slam", camera: "punch-in", sfx: "thud" },
  { id: "s2", startFrame: 73, endFrame: 139, field: "peach", archetype: "big-chart", camera: "push-in", sfx: "whoosh" },
  { id: "s3", startFrame: 139, endFrame: 211, field: "sky", archetype: "before-after-slider", camera: "whip", sfx: "pop" },
  { id: "s4", startFrame: 211, endFrame: 286, field: "lilac", archetype: "label-on-object", camera: "pan-drift", sfx: "pop" },
  { id: "s5", startFrame: 286, endFrame: 350, field: "mint", archetype: "newspaper-headline", camera: "punch-in", sfx: "thud" },
  { id: "s6", startFrame: 350, endFrame: 411, field: "butter", archetype: "timeline-path", camera: "whip", sfx: "whoosh" },
  { id: "s7", startFrame: 411, endFrame: 469, field: "peach", archetype: "sticky-note-board", camera: "punch-in", sfx: "click" },
  { id: "s8", startFrame: 469, endFrame: 542, field: "sky", archetype: "receipt-invoice", camera: "push-in", sfx: "tick" },
  { id: "s9", startFrame: 542, endFrame: 620, field: "mint", archetype: "split-duel", camera: "punch-in", sfx: "ding" },
  { id: "s10", startFrame: 620, endFrame: 695, field: "lilac", archetype: "meter-gauge", camera: "push-in", sfx: "riser" },
  { id: "s11", startFrame: 695, endFrame: 772, field: "butter", archetype: "scale-balance", camera: "punch-in", sfx: "thud" },
  { id: "s12", startFrame: 772, endFrame: 849, field: "mint", archetype: "funnel", camera: "pan-drift", sfx: "ding" },
  { id: "s13", startFrame: 849, endFrame: 926, field: "peach", archetype: "checklist", camera: "push-in", sfx: "pop" },
  { id: "s14", startFrame: 926, endFrame: 999, field: "sky", archetype: "calendar", camera: "punch-in", sfx: "ding" },
  { id: "s15", startFrame: 999, endFrame: 1072, field: "lilac", archetype: "chat-thread", camera: "pan-drift", sfx: "click" },
  { id: "s16", startFrame: 1072, endFrame: 1146, field: "butter", archetype: "podium-leaderboard", camera: "push-in", sfx: "ding" },
];
