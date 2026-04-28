export interface CourseSection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface CourseDocument {
  title: string;
  sections: CourseSection[];
}
