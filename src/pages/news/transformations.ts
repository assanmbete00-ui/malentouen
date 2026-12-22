import type { TFunction } from "i18next";
import type { NewsArticleSource } from "./data/news_articles";
import type { NewsArticleItem } from "./types";

// News keeps its two-digit day presentation, using the selected UI language.
export function formatNewsDate(value: string, language: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(language, {
    day: "2-digit", month: "long", year: "numeric",
    // Source publication dates are calendar dates, parsed as UTC by JavaScript.
    timeZone: "UTC",
  }).format(date);
}

export function toNewsArticle(
  source: NewsArticleSource,
  translate: TFunction,
  language: string,
): NewsArticleItem {
  return {
    id: source.id,
    slug: source.slug,
    image: source.image,
    imageAlt: translate(source.imageAltKey),
    category: {
      id: source.category.id,
      slug: source.category.slug,
      label: translate(source.category.labelKey),
    },
    publishedAt: source.publishedAt,
    formattedDate: formatNewsDate(source.publishedAt, language),
    title: translate(source.titleKey),
    excerpt: translate(source.excerptKey),
    href: source.href,
  };
}
