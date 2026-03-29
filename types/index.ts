export type Stage = 'Applied' | 'Shortlisted' | 'Interview' | 'Offered' | 'Hired';

export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  currentRole: string;
  currentCompany: string;
  experience: number; // years
  matchScore: number; // 0 - 100
  status: Stage;
  lastActivity: string; // ISO date string
  email: string;
  phone: string;
  location: string;
  skills: string[];
  interviewStatus?: string;
  notes?: string;
  appliedDate: string;
  resumeLink?: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  openPositions: number;
  hiringManager: string;
  totalApplicants: number;
  postedDate: string;
  description?: string;
}

export interface PipelineColumn {
  stage: Stage;
  color: string;
  bgColor: string;
  borderColor: string;
  count: number;
}

export interface FilterState {
  search: string;
  stage: Stage | 'All';
  experienceMin: number;
  experienceMax: number;
  scoreMin: number;
  scoreMax: number;
}
