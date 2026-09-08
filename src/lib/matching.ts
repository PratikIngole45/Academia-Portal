// ============ SKILL MATCHING ENGINE ============
// Simple weighted keyword overlap scoring as per MVP spec:
// score = matched_required_skills / total_required_skills * 100

import { Job, StudentProfile, MatchResult } from "./types";

/**
 * Calculate match score between a student's skills and a job's requirements.
 * Uses weighted keyword overlap: score = (matched / total_required) * 100
 */
export function calculateMatchScore(
  studentSkills: string[],
  requiredSkills: string[],
  preferredSkills?: string[]
): { score: number; matchedSkills: string[]; missingSkills: string[] } {
  const studentSkillsLower = studentSkills.map((s) => s.toLowerCase());

  // Required skills matching
  const matchedRequired = requiredSkills.filter((skill) =>
    studentSkillsLower.includes(skill.toLowerCase())
  );
  const missingRequired = requiredSkills.filter(
    (skill) => !studentSkillsLower.includes(skill.toLowerCase())
  );

  // Base score from required skills (80% weight)
  const requiredScore =
    requiredSkills.length > 0
      ? (matchedRequired.length / requiredSkills.length) * 80
      : 0;

  // Bonus from preferred skills (20% weight)
  let preferredScore = 0;
  const matchedPreferred: string[] = [];
  if (preferredSkills && preferredSkills.length > 0) {
    const matched = preferredSkills.filter((skill) =>
      studentSkillsLower.includes(skill.toLowerCase())
    );
    matchedPreferred.push(...matched);
    preferredScore = (matched.length / preferredSkills.length) * 20;
  }

  const totalScore = Math.round(requiredScore + preferredScore);

  return {
    score: Math.min(totalScore, 100),
    matchedSkills: [...matchedRequired, ...matchedPreferred],
    missingSkills: missingRequired,
  };
}

/**
 * Get recommended jobs for a student, sorted by match score
 */
export function getRecommendedJobs(
  student: StudentProfile,
  jobs: Job[]
): MatchResult[] {
  const activeJobs = jobs.filter((job) => job.status === "active");

  const results: MatchResult[] = activeJobs.map((job) => {
    const { score, matchedSkills, missingSkills } = calculateMatchScore(
      student.skills,
      job.requiredSkills,
      job.preferredSkills
    );
    return { job, matchScore: score, matchedSkills, missingSkills };
  });

  // Sort by match score descending
  results.sort((a, b) => b.matchScore - a.matchScore);

  return results;
}

/**
 * Get match score label and color
 */
export function getMatchLabel(score: number): {
  label: string;
  color: string;
  bgColor: string;
} {
  if (score >= 80)
    return { label: "Excellent Match", color: "text-emerald-400", bgColor: "bg-emerald-500/10" };
  if (score >= 60)
    return { label: "Good Match", color: "text-blue-400", bgColor: "bg-blue-500/10" };
  if (score >= 40)
    return { label: "Fair Match", color: "text-amber-400", bgColor: "bg-amber-500/10" };
  return { label: "Low Match", color: "text-red-400", bgColor: "bg-red-500/10" };
}

/**
 * Process skill assessment answers and generate skill scores
 */
export function processAssessment(
  answers: Record<string, string>,
  questions: { id: string; skill: string; type: string; correctAnswer?: string }[]
): { skillScores: Record<string, number>; strengths: string[]; gaps: string[] } {
  const skillScores: Record<string, number> = {};
  const skillCounts: Record<string, { total: number; score: number }> = {};

  questions.forEach((q) => {
    const answer = answers[q.id];
    if (!answer) return;

    if (!skillCounts[q.skill]) {
      skillCounts[q.skill] = { total: 0, score: 0 };
    }

    if (q.type === "multiple-choice" && q.correctAnswer) {
      skillCounts[q.skill].total += 100;
      skillCounts[q.skill].score += answer === q.correctAnswer ? 100 : 0;
    } else if (q.type === "rating") {
      const rating = parseInt(answer);
      skillCounts[q.skill].total += 100;
      skillCounts[q.skill].score += (rating / 5) * 100;
    }
  });

  Object.entries(skillCounts).forEach(([skill, { total, score }]) => {
    skillScores[skill] = total > 0 ? Math.round(score / (total / 100)) : 0;
  });

  const sortedSkills = Object.entries(skillScores).sort(([, a], [, b]) => b - a);
  const strengths = sortedSkills
    .filter(([, score]) => score >= 60)
    .map(([skill]) => skill);
  const gaps = sortedSkills
    .filter(([, score]) => score < 60)
    .map(([skill]) => skill);

  return { skillScores, strengths, gaps };
}
