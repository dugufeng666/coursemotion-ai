export type SceneKind = "intro" | "lesson" | "outro";

export interface SceneVisual {
  layout: "title" | "bullets" | "summary";
  eyebrow: string;
  bullets: string[];
  motion: "fade-in" | "slow-zoom" | "pan-left";
}

export interface StoryboardScene {
  id: string;
  kind: SceneKind;
  title: string;
  narration: string;
  durationSeconds: number;
  visual: SceneVisual;
}

export interface Storyboard {
  title: string;
  scenes: StoryboardScene[];
}
