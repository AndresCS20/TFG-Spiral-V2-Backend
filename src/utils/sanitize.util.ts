import xss from "xss";

export function sanitizeString(input: string): string;
export function sanitizeString(input: string[]): string[];
export function sanitizeString(
  input: string | string[]
): string | string[] {
  if (Array.isArray(input)) {
    return input.map((s) => xss(s.trim()));
  }
  return xss(input.trim());
}
