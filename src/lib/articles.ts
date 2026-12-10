import fs from "node:fs";
import path from "node:path";

export interface ArticleSection {
  heading: string;
  level?: 2 | 3;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ProductReviewEntry {
  name: string;
  badge: string;
  wattage: string;
  capacity: string;
  estMonthlyCost: string;
  bestFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface ArticleData {
  id: string;
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  metaDescription: string;
  directAnswer: string;
  featuredImage: string | null;
  imageAlt: string | null;
  imageWidth?: number;
  imageHeight?: number;
  wordCount: number;
  readTime: string;
  updatedAt: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  relatedSlugs: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: ProductReviewEntry[];
  sections: ArticleSection[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: Array<{ question: string; answer: string }>;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getArticlesSummary(limit?: number, filterType?: "transactional" | "informational"): ArticleData[] {
  const slugs = getAllArticleSlugs();
  const items: ArticleData[] = [];
  for (const slug of slugs) {
    const art = getArticleBySlug(slug);
    if (!art) continue;
    if (filterType && art.type !== filterType) continue;
    items.push(art);
    if (limit && items.length >= limit) break;
  }
  return items;
}
