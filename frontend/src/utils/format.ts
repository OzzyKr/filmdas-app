// "joined march 2026" — matches the lowercase styling in the Profile prototype.
export function formatJoinDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const month = d.toLocaleString('en-US', { month: 'long' }).toLowerCase();
  return `joined ${month} ${d.getFullYear()}`;
}
