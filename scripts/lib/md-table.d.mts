export function splitRow(line: string): string[];
export function readTable(
  markdown: string,
  heading: string,
  requiredColumns: string[],
  path: string,
): { rows: { line: number; cells: Record<string, string> }[]; errors: string[] };
