// ============ DATA TYPES FOR THE ENTIRE APP ============

// User roles
export type UserRole = "student" | "industry";

// Base user from Firebase Auth
export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  createdAt: string;
}

// Student profile stored in Firestore
export interface StudentProfile {
  uid: string;
  name: string;
  email: string;
  college: string;
  degree: string;
  year: number;
  location: string;
  bio: string;
  avatar?: string;
  skills: string[];
  skillScores: Record<string, number>; // skill name -> score (0-100)
  projects: Project[];
  certifications: string[];
  resumeURL?: string;
  appliedJobs: string[]; // job IDs
  assessmentCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// Project in student portfolio
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  imageURL?: string;
}

// Company profile for industry users
export interface Company {
  uid: string;
  name: string;
  email: string;
  industry: string;
  description: string;
  website: string;
  location: string;
  size: string; // "1-50", "51-200", "201-500", "500+"
  logo?: string;
  foundedYear?: number;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Job / Internship posting
export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  title: string;
  description: string;
  requiredSkills: string[];
  preferredSkills?: string[];
  location: string;
  type: "internship" | "full-time" | "part-time" | "contract";
  mode: "remote" | "onsite" | "hybrid";
  stipend?: string;
  salary?: string;
  duration?: string;
  deadline: string;
  openings: number;
  applicationsCount: number;
  status: "active" | "closed" | "draft";
  createdAt: string;
  updatedAt: string;
}

// Application from a student to a job
export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentCollege: string;
  studentAvatar?: string;
  jobId: string;
  jobTitle: string;
  companyId: string;
  companyName: string;
  status: ApplicationStatus;
  matchScore: number; // 0-100
  coverLetter?: string;
  feedback?: string; // AI Upskilling Feedback
  appliedAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "success" | "warning" | "info";
  read: boolean;
  createdAt: string;
}

export type ApplicationStatus =
  | "applied"
  | "shortlisted"
  | "interview"
  | "selected"
  | "rejected";

// Skill questionnaire
export interface SkillQuestion {
  id: string;
  category: string; // "technical" | "soft-skills" | "domain"
  question: string;
  type: "multiple-choice" | "rating";
  options?: string[];
  correctAnswer?: string; // for MCQ
  skill: string; // which skill this maps to
}

export interface Questionnaire {
  id: string;
  title: string;
  description: string;
  questions: SkillQuestion[];
  totalTime: number; // minutes
  createdAt: string;
}

// Skill assessment result
export interface AssessmentResult {
  studentId: string;
  questionnaireId: string;
  answers: Record<string, string>; // questionId -> answer
  skillScores: Record<string, number>;
  overallScore: number;
  strengths: string[];
  gaps: string[];
  completedAt: string;
}

// For the matching engine
export interface MatchResult {
  job: Job;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
}

// Dashboard stats
export interface StudentDashboardStats {
  totalApplications: number;
  shortlisted: number;
  interviews: number;
  selected: number;
  skillScore: number;
  profileCompletion: number;
}

export interface IndustryDashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  shortlisted: number;
  hired: number;
}
