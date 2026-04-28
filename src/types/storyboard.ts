export type SceneKind = "intro" | "lesson" | "outro";
export type CourseMotionStyle = "keynote" | "slide" | "whiteboard";
export type AnimationEffect = "fade-in" | "pop" | "slide-in" | "draw-line" | "pulse" | "highlight" | "pan";
export type TemplateBackground = "plain" | "rich";
export type WatermarkPlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";
export type SubtitleMode = "off" | "burned-in";

export interface StyleConfig {
  id: CourseMotionStyle;
  background: TemplateBackground;
  watermark: {
    enabled: boolean;
    text: string;
    opacity: number;
    placement: WatermarkPlacement;
  };
  subtitles: {
    mode: SubtitleMode;
  };
}

export interface SceneVisual {
  layout: "title" | "bullets" | "summary";
  eyebrow: string;
  bullets: string[];
  motion: "fade-in" | "slow-zoom" | "pan-left";
}

export interface VisualElement {
  id: string;
  kind: "container" | "icon" | "label" | "arrow" | "caption";
  text?: string;
  role?: "subject" | "source" | "target" | "connector" | "emphasis";
}

export interface StoryboardStep {
  id: string;
  title: string;
  narration: string;
  subtitle: string;
  durationSeconds: number;
  visual: {
    kind: "diagram" | "text" | "icon" | "comparison" | "process";
    prompt: string;
    elements: VisualElement[];
  };
  animation: {
    effect: AnimationEffect;
    target?: string;
  };
}

export interface StoryboardScene {
  id: string;
  kind: SceneKind;
  title: string;
  narration: string;
  durationSeconds: number;
  visual: SceneVisual;
  steps: StoryboardStep[];
}

export interface Storyboard {
  title: string;
  scenes: StoryboardScene[];
}
