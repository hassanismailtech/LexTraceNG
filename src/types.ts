export type LegalLanguage = "English" | "Pidgin" | "Yoruba" | "Igbo" | "Hausa";

export interface StageTranslations {
  English: string;
  Pidgin: string;
  Yoruba: string;
  Igbo: string;
  Hausa: string;
}

export interface ProcedureStage {
  id: string;
  title: string;
  titleTranslations: StageTranslations;
  iconName: string; // references lucide icon
  timeline: string;
  constitutionalRights?: string; // rights description
  summary: StageTranslations; // localized short summary
  fullExplanation: StageTranslations; // localized long explanation
  keySteps: string[]; // steps a citizen must take
  commonPitfalls: string[]; // what to avoid
}

export interface Procedure {
  id: "civil" | "criminal" | "appeal";
  title: string;
  description: string;
  applicableLaw: string; // e.g., "Criminal Procedure ACT (South) / Code (North)"
  stages: ProcedureStage[];
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  procedureType: "civil" | "criminal" | "appeal";
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}
