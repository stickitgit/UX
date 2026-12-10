import type { StudyPlan } from "./types";

const studyPlanKey = "student-portal-study-plan";

export const emptyStudyPlan: StudyPlan = {
  uxEnrolled: false,
  osEnrolled: false,
  mathGroupChanged: false,
};

export function readStudyPlan(): StudyPlan {
  try {
    const saved = window.localStorage.getItem(studyPlanKey);
    if (!saved) return emptyStudyPlan;

    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed !== "object" || parsed === null) return emptyStudyPlan;

    const plan = parsed as Partial<StudyPlan>;
    return {
      uxEnrolled: plan.uxEnrolled === true,
      osEnrolled: plan.osEnrolled === true,
      mathGroupChanged: plan.mathGroupChanged === true,
    };
  } catch {
    return emptyStudyPlan;
  }
}

export function saveStudyPlan(plan: StudyPlan) {
  try {
    window.localStorage.setItem(studyPlanKey, JSON.stringify(plan));
  } catch {
    // The flow still works for the current session when storage is unavailable.
  }
}
