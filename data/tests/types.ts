export type QuestionBase = {
  id: string;
  domainId: "fundamentals" | "infrastructures" | "hardware" | "protocols" | "troubleshooting";
  subobjectiveId: string;
  question: string;
  explanation: string;
};

export type SingleChoice = QuestionBase & {
  type: "single";
  options: string[];
  correct: number;
};

export type MultiChoice = QuestionBase & {
  type: "multi";
  options: string[];
  correct: number[]; // indices, 2+ correct
  pickN?: number; // hint for how many to select
};

export type TrueFalse = QuestionBase & {
  type: "tf";
  correct: boolean;
};

export type Ordering = QuestionBase & {
  type: "order";
  items: string[]; // listed in correct order
};

export type Matching = QuestionBase & {
  type: "match";
  left: string[];
  right: string[]; // matched 1:1 by index with left
};

export type Question =
  | SingleChoice
  | MultiChoice
  | TrueFalse
  | Ordering
  | Matching;

export type Test = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questions: Question[];
};
