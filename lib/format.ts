import { CATEGORIES, type Item } from "./types";

const TZ = "Africa/Maputo";

export function categoryLabel(key: string): string {
  return key in CATEGORIES ? CATEGORIES[key as keyof typeof CATEGORIES] : "Outros";
}

/** Converte "AAAA-MM-DD" em "10 de novembro de 2026". */
export function formatDay(day: string): string {
  const d = new Date(`${day}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return day;
  return d.toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });
}

/** Data de hoje em Maputo no formato AAAA-MM-DD. */
export function todayMaputo(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

export function isPast(day: string): boolean {
  return day < todayMaputo();
}

/** Dias que faltam até "AAAA-MM-DD" (0 = hoje, negativo = já passou). */
export function daysUntil(day: string): number {
  const a = Date.parse(`${day}T00:00:00Z`);
  const b = Date.parse(`${todayMaputo()}T00:00:00Z`);
  return Math.round((a - b) / 86_400_000);
}

export function whatsappText(item: Item, siteUrl: string): string {
  const lines = [`*${item.title}*`, "", item.summary];
  if (item.deadline) lines.push("", `Prazo: ${formatDay(item.deadline)}`);
  if (item.action && item.action.toLowerCase() !== "não informado") lines.push(`O que fazer: ${item.action}`);
  lines.push("", `Fonte: ${item.sourceUrl}`);
  if (item.verifiedAt) lines.push(`Verificado em ${formatDateTime(item.verifiedAt)}`);
  lines.push(`${siteUrl}/noticia/${item.id}`);
  return lines.join("\n");
}
