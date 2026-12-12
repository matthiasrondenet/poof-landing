export type Lang = 'en' | 'fr';

export type Localized<T> = Record<Lang, T>;

export interface Table {
  head: string[];
  rows: string[][];
}

export type RichText = string | (string | { strong: string })[];

// A section of a legal page.
export interface Block {
  id: string;
  title: string;
  paragraphs?: string[];
  table?: Table;
  items?: RichText[];
  after?: string[];
}

export interface Tldr {
  id: string;
  title: string;
  items: string[];
}

export interface DocCopy {
  documentTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  tocLabel: string;
  updated: string;
  tldr?: Tldr;
  blocks: Block[];
}
