export const CATEGORIES = {
  exames: "Exames",
  ingresso: "Ingresso e inscrições",
  bolsas: "Bolsas de estudo",
  estagios: "Estágios e emprego",
  politica: "Regras e políticas",
  guias: "Guias para estudantes",
  outros: "Outros",
} as const;

export type Category = keyof typeof CATEGORIES;

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as Category[];

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && value in CATEGORIES;
}

export type SourceType = "rss" | "html";

export interface Source {
  id: string;
  name: string;
  url: string;
  type: SourceType;
  /** Seletor CSS opcional para limitar o texto lido numa página HTML (ex.: "main", "#conteudo"). */
  selector?: string;
  /** Fontes oficiais ganham a etiqueta "Fonte oficial" nas publicações. */
  official: boolean;
  enabled: boolean;
  lastChecked?: string;
  lastStatus?: string;
  lastHash?: string;
}

export type ItemStatus = "draft" | "published" | "rejected";

export interface Item {
  id: string;
  status: ItemStatus;
  sourceId: string;
  sourceName: string;
  sourceOfficial: boolean;
  /** Ligação para a página original (artigo, edital ou página monitorizada). */
  sourceUrl: string;
  originalTitle: string;
  /** Chave usada para não processar o mesmo conteúdo duas vezes. */
  dedupeKey: string;
  fetchedAt: string;

  title: string;
  summary: string;
  /** O que o estudante deve fazer (ou "não informado"). */
  action: string;
  category: Category;
  /** Prazo final no formato AAAA-MM-DD, quando a fonte o indica claramente. */
  deadline: string | null;
  keyDates: string[];

  /** Texto gerado por IA. Todo o conteúdo passa por revisão humana antes de ser publicado. */
  aiGenerated: boolean;
  /** Data em que uma pessoa confirmou o resumo contra a fonte. */
  verifiedAt?: string;
  publishedAt?: string;
}

export interface CollectReport {
  sourceId: string;
  sourceName: string;
  checked: number;
  created: number;
  skipped: number;
  errors: string[];
}

export interface Database {
  sources: Source[];
  items: Item[];
  /** Chaves de conteúdo já processado (incluindo o que a IA considerou irrelevante). */
  seenKeys: string[];
  lastRun?: { at: string; reports: CollectReport[] };
}

export function emptyDb(): Database {
  return { sources: [], items: [], seenKeys: [] };
}
