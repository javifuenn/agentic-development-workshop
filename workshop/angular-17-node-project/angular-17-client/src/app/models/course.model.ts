export interface CoursePhase {
  id?: string;
  title?: string;
  order?: number;
  videoUrl?: string;
}

export interface Course {
  id?: string;
  title?: string;
  description?: string;
  phases?: CoursePhase[];
}
