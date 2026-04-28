import type { CourseMotionStyle, StyleConfig } from "../types/storyboard.js";

const supportedStyles = new Set<CourseMotionStyle>(["keynote", "slide", "whiteboard"]);

export function resolveStyleConfig(style?: string): StyleConfig {
  const id = parseStyleId(style);

  if (id === "slide") {
    return {
      id,
      background: "plain",
      watermark: {
        enabled: true,
        text: "@CourseMotion",
        opacity: 0.82,
        placement: "top-right",
      },
      subtitles: {
        mode: "burned-in",
      },
    };
  }

  if (id === "whiteboard") {
    return {
      id,
      background: "plain",
      watermark: {
        enabled: true,
        text: "@CourseMotion",
        opacity: 0.78,
        placement: "top-right",
      },
      subtitles: {
        mode: "burned-in",
      },
    };
  }

  return {
    id: "keynote",
    background: "rich",
    watermark: {
      enabled: true,
      text: "@CourseMotion",
      opacity: 0.95,
      placement: "top-right",
    },
    subtitles: {
      mode: "burned-in",
    },
  };
}

function parseStyleId(style?: string): CourseMotionStyle {
  const candidate = style?.trim().toLowerCase();

  if (candidate && supportedStyles.has(candidate as CourseMotionStyle)) {
    return candidate as CourseMotionStyle;
  }

  return "keynote";
}
