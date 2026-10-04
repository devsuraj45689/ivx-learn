export const applicationStatuses = [
  "new",
  "talking",
  "confirmed",
  "paid",
  "in_batch",
  "rejected",
] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number];

export type Application = {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: ApplicationStatus;
  name: string;
  whatsapp: string;
  email: string;
  course: string;
  experienceLevel: string;
  currentRole: string;
  programmingExperience: string;
  productExperience: string;
  goal: string;
  whyJoin: string;
  preferredBatch: string;
  github: string;
  linkedin: string;
  portfolio: string;
  weeklyCommitment: string;
  source: string;
  referrer: string;
  driveBackup: boolean;
  notes: string;
  archived: boolean;
};

export type ApplicationWrite = {
  name: string;
  whatsapp: string;
  email: string;
  course?: string;
  experienceLevel?: string;
  currentRole?: string;
  programmingExperience?: string;
  productExperience?: string;
  goal?: string;
  whyJoin?: string;
  preferredBatch?: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  weeklyCommitment?: string;
  source?: string;
  referrer?: string;
  notes?: string;
};

export const statusLabels: Record<ApplicationStatus, string> = {
  new: "New",
  talking: "Talking",
  confirmed: "Confirmed",
  paid: "Paid",
  in_batch: "In batch",
  rejected: "Rejected",
};

export const sourceLabels: Record<string, string> = {
  website_apply: "Apply form",
  referral: "Referral",
  whatsapp: "WhatsApp",
  admin: "Added manually",
};

export const experienceLabels: Record<string, string> = {
  student: "Student developer",
  react: "Frontend developer",
  working: "Working developer",
  other: "Other",
};

export const batchLabels: Record<string, string> = {
  next: "Next available cohort",
  "30": "30-Day AI SaaS",
  "90": "90-Day AI Product Engineer",
};
