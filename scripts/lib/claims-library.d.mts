export type ParsedStat = {
  id: string;
  wording: string;
  publisher: string;
  url: string;
  sourceDate: string;
  status: string;
  notes: string;
  line: number;
};
export const STATUSES: string[];
export function parseLibrary(
  markdown: string,
  path: string,
): { stats: ParsedStat[]; notStats: { source: string; why: string; line: number; pattern: RegExp }[]; errors: string[] };
