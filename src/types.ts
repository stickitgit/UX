export type Screen =
  | "subjects"
  | "ux-groups"
  | "confirmation"
  | "success"
  | "schedule"
  | "os-groups"
  | "os-confirmation"
  | "os-success"
  | "solutions"
  | "alternatives"
  | "contact";

export type StudyPlan = {
  uxEnrolled: boolean;
  osEnrolled: boolean;
  mathGroupChanged: boolean;
};

export type ScheduleEntry = {
  day: string;
  time: string;
  subject: string;
  group: string;
  room?: string;
};
