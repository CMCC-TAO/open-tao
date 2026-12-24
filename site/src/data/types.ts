export type Media = {
  src: string;
  poster: string;
  placeholder?: boolean;
  captions?: string;
};

export type Evaluation = {
  robot: string;
  successes: number;
  trials: number;
  criterion: string;
  video: string;
};

export type TaskSubtask = {
  name: string;
  steps?: number;
  successRate?: string;
  instruction?: string;
  evaluationOnly?: boolean;
  media?: Media;
};

export type Task = {
  id: string;
  role: string;
  name: string;
  description: string;
  steps?: number;
  evaluatedTask?: string;
  evaluationRoom?: string;
  skills: string[];
  successRate?: string;
  subtasks?: TaskSubtask[];
  media?: Media;
  evaluation?: Evaluation;
};

export type Room = {
  id: 'living' | 'kitchen' | 'dining' | 'study' | 'bedroom' | 'bathroom' | 'balcony' | 'entryway';
  name: string;
  zh: string;
  tasks: Task[];
};

export type ArchitectureFeature = {
  id: string;
  title: string;
  tone: "blue" | "teal" | "violet" | "amber" | "rose";
  detail: string;
  figureNumber?: number;
  link?: { href: string; label: string };
};

export type Paper = {
  name: string;
  title: string;
  href: string;
};

export type TrainingData = {
  releaseScale?: { trajectories: string; hours: string };
  distributionTitle: string;
  distribution: { key: string; label: string; trajectories: number; normalizedHours: number }[];
  embodiments: { name: string; layout: 'dual' | 'single' }[];
};

export type ApplicationsSection = {
  name: string;
  summary: string;
  media: Media;
  locations: string[];
  deploymentNote?: (string | { strong: string } | { label: string; href: string })[];
  workflow: { title: string; detail: string }[];
};

export type Resource = {
  label: string;
  detail: string;
  href?: string;
};

export type DiagramData = {
  summary?: string;
  caption: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  features: ArchitectureFeature[];
};

export type VersionStatus = 'current' | 'published' | 'archived' | 'planned';

export type ModelVersion = {
  id: string;
  label: string;
  status: VersionStatus;
  path: string;
  meta: {
    title: string;
    description: string;
  };
  name: string;
  title: string;
  tagline: string;
  expansion: string;
  description: string;
  introParts: string[];
  hero: Media | { youtubeId: string };
  floorPlan?: string;
  homeSkillsSummary?: string;
  homeSkillsCoverage?: string;
  rooms: Room[];
  model: DiagramData;
  training: DiagramData & { data: TrainingData };
  applications?: ApplicationsSection;
  papers: Paper[];
  resources: Resource[];
};
