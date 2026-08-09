// utils/isMessageInPeriod.ts
export function isMessageInPeriod(
  startDate: string | null,
  endDate: string | null,
  now: Date = new Date()
): boolean {
  if (startDate && now < new Date(startDate)) return false;
  if (endDate && now > new Date(endDate)) return false;
  return true;
}