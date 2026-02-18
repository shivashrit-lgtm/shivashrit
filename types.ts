
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

export interface SkillScore {
  category: string;
  current: number;
  required: number;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  resources: string[];
  timeline: string; // Added timeline property
  status: 'pending' | 'in-progress' | 'completed';
}

export interface AssessmentResult {
  subject: string;
  scores: SkillScore[];
  summary: string;
  roadmap: RoadmapStep[];
}

export type Subject = 'CSE' | 'ML' | 'IoT' | 'Data Science' | 'Web Development';

export interface UserProgress {
  completedSteps: string[];
}
