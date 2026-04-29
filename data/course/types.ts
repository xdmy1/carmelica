export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; variant: "tip" | "info" | "warn" | "love"; title?: string; text: string }
  | { type: "code"; lang?: string; code: string }
  | { type: "key"; title: string; items: string[] };

export type Lesson = {
  id: string;
  domainId: string;
  subobjectiveId: string;
  number: string; // e.g. "1.1"
  title: string;
  summary: string;
  estimatedMinutes: number;
  blocks: Block[];
  keyTerms: { term: string; definition: string }[];
};
