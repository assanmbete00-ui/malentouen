import type { EventSource } from "./types";

// Event dates are local calendar days. Retain the existing local-date semantics.
export function toLocalEventDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatEventDate(value: string, language: string): string {
  const date = toLocalEventDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(language, {
    day: "numeric", month: "long", year: "numeric",
  }).format(date);
}

export function formatEventTime(date: string, start: string, language: string, end?: string): string {
  const format = (time: string) => {
    const value = new Date(`${date}T${time}`);
    if (Number.isNaN(value.getTime())) return time;
    return new Intl.DateTimeFormat(language, {
      hour: "2-digit", minute: "2-digit",
    }).format(value);
  };
  return end ? `${format(start)} – ${format(end)}` : format(start);
}

// Home deliberately keeps source order, all dates and literal 24-hour times.
// Events classifies by day (today included in upcoming), then by start time.
// Exact ties retain source order; invalid dates belong to neither group.
export function selectPageEvents(events: readonly EventSource[], now: Date) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const compare = (a: EventSource, b: EventSource) =>
    toLocalEventDate(a.date).getTime() - toLocalEventDate(b.date).getTime() ||
    a.startTime.localeCompare(b.startTime);
  return {
    upcoming: events.filter((item) => toLocalEventDate(item.date) >= today).sort(compare),
    past: events.filter((item) => toLocalEventDate(item.date) < today).sort((a, b) => compare(b, a)),
  };
}
