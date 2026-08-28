export type ProjectCategory = 'Classification' | 'NLP / Classification' | 'Regression';

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
  type?: 'primary' | 'secondary';
}

export interface EdaFinding {
  label: string;
  value: string | number;
  significance: string;
  type?: 'correlation' | 'behavior' | 'distribution';
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  datasetSummary: {
    totalRecords?: string;
    cleanedRecords?: string;
    duplicatesRemoved?: string;
    targetDistribution?: {
      label: string;
      count: number;
      percentage: string;
    }[];
    notes?: string;
  };
  edaFindings?: EdaFinding[];
  featureCorrelations?: {
    feature: string;
    correlation: number;
    description?: string;
  }[];
  engineeredFeatures?: {
    name: string;
    relationship: string;
    correlation: number;
  }[];
  model: {
    name: string;
    type: string;
    highlights: string[];
  };
  metrics: ProjectMetric[];
  approach: string[];
  engineeringArchitecture: {
    pipeline: string[];
    components: {
      name: string;
      detail: string;
    }[];
    frameworks: string[];
  };
  lessonsLearned: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
}

export interface PipelineStage {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  description: string;
  keyOperations: string[];
  toolsUsed: string[];
  failureModesHandled: string[];
  engineeringRationale: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    evidence: string;
    role: string;
  }[];
}

export interface TimelineItem {
  year: string;
  badge: string;
  title: string;
  description: string;
  achievements: string[];
}

export interface FocusPillar {
  title: string;
  tagline: string;
  description: string;
  coreConcepts: string[];
}
