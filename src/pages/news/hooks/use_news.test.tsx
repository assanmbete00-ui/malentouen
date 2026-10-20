import { act, renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import useNews from "./use_news";
import useNewsArticle from "./use_news_article";
import { NEWS_ARTICLES } from "../data/news_articles";
import { NEWS_FEATURED, NEWS_LATEST, NEWS_COMMUNITY_CULTURE, NEWS_PROJECTS_DEVELOPMENT, NEWS_OFFICIAL_UPDATES } from "../config";
import { formatNewsDate, toNewsArticle } from "../transformations";
import fr from "../../../../public/locales/fr/translate.json";
import en from "../../../../public/locales/en/translate.json";

let mockSlug: string | undefined;
jest.mock("react-router-dom", () => ({ useParams: () => ({ slug: mockSlug }) }), { virtual: true });
jest.mock("@hooks/use_translate", () => ({ __esModule: true, default: require("../../../hooks/use_translate").default }), { virtual: true });
jest.mock("@assets/images/news/banner/banner.jpg", () => require("../../../assets/images/news/banner/banner.jpg"), { virtual: true });
jest.mock("@assets/images/news/community/news1.jpg", () => require("../../../assets/images/news/community/news1.jpg"), { virtual: true });
jest.mock("@assets/images/news/community/news2.jpg", () => require("../../../assets/images/news/community/news2.jpg"), { virtual: true });
jest.mock("@assets/images/news/community/news3.png", () => require("../../../assets/images/news/community/news3.png"), { virtual: true });
jest.mock("@assets/images/news/community/news4.jpg", () => require("../../../assets/images/news/community/news4.jpg"), { virtual: true });
jest.mock("@assets/images/news/featured/featured.png", () => require("../../../assets/images/news/featured/featured.png"), { virtual: true });
jest.mock("@assets/images/news/latest/news1.jpg", () => require("../../../assets/images/news/latest/news1.jpg"), { virtual: true });
jest.mock("@assets/images/news/latest/news2.jpg", () => require("../../../assets/images/news/latest/news2.jpg"), { virtual: true });
jest.mock("@assets/images/news/latest/news3.jpg", () => require("../../../assets/images/news/latest/news3.jpg"), { virtual: true });
jest.mock("@assets/images/news/latest/news4.jpg", () => require("../../../assets/images/news/latest/news4.jpg"), { virtual: true });
jest.mock("@assets/images/news/latest/news5.jpg", () => require("../../../assets/images/news/latest/news5.jpg"), { virtual: true });
jest.mock("@assets/images/news/latest/news6.jpg", () => require("../../../assets/images/news/latest/news6.jpg"), { virtual: true });
jest.mock("@assets/images/news/projects/project1.jpg", () => require("../../../assets/images/news/projects/project1.jpg"), { virtual: true });
jest.mock("@assets/images/news/projects/project2.jpg", () => require("../../../assets/images/news/projects/project2.jpg"), { virtual: true });
jest.mock("@assets/images/news/projects/projects3.jpg", () => require("../../../assets/images/news/projects/projects3.jpg"), { virtual: true });

async function setup(language: "fr" | "en") {
  const i18n = createInstance();
  await i18n.init({ lng: language, fallbackLng: "fr", resources: { fr: { translation: fr }, en: { translation: en } }, interpolation: { escapeValue: false } });
  const wrapper = ({ children }: PropsWithChildren) => <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
  return { i18n, wrapper };
}

it.each(["fr", "en"] as const)("preserves article data and section-specific contracts in %s", async (language) => {
  const { wrapper, i18n } = await setup(language);
  const { result } = renderHook(() => useNews(), { wrapper });
  for (const [items, sources] of [
    [result.current.latest.items, NEWS_LATEST.items],
    [result.current.communityCulture.items, NEWS_COMMUNITY_CULTURE.items],
    [result.current.projectsDevelopment.items, NEWS_PROJECTS_DEVELOPMENT.items],
  ] as const) {
    expect(items).toHaveLength(sources.length);
    sources.forEach((source, index) => {
      expect(items[index]).toEqual({
        id: source.id, slug: source.slug, image: source.image, imageAlt: i18n.t(source.imageAltKey),
        category: { id: source.category.id, slug: source.category.slug, label: i18n.t(source.category.labelKey) },
        publishedAt: source.publishedAt,
        formattedDate: new Intl.DateTimeFormat(language, { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(source.publishedAt)),
        title: i18n.t(source.titleKey), excerpt: i18n.t(source.excerptKey), href: source.href,
      });
    });
  }
  expect(result.current.featured.article).toEqual({ ...toNewsArticle(NEWS_FEATURED.article, i18n.t, language), featured: true });
  NEWS_OFFICIAL_UPDATES.items.forEach((source, index) => {
    expect(result.current.officialUpdates.items[index]).toMatchObject({ id: source.id, slug: source.slug, type: source.type, href: source.href, actionLabel: i18n.t(source.actionLabelKey) });
    expect(result.current.officialUpdates.items[index]).not.toHaveProperty("image");
  });
});

it("updates list and article dates on a real i18next language change, preserving all slug lookups", async () => {
  const { wrapper, i18n } = await setup("fr");
  mockSlug = NEWS_ARTICLES[0].slug;
  const { result, rerender } = renderHook(() => ({ news: useNews(), detail: useNewsArticle() }), { wrapper });
  expect(result.current.detail.article?.formattedDate).toBe("13 août 2026");
  await act(async () => { await i18n.changeLanguage("en"); });
  expect(result.current.news.featured.article.formattedDate).toBe("August 13, 2026");
  expect(result.current.detail.article?.formattedDate).toBe("August 13, 2026");
  for (const source of NEWS_ARTICLES) {
    mockSlug = source.slug;
    rerender();
    expect(result.current.detail.article).toMatchObject({ ...toNewsArticle(source, i18n.t, "en"), action: { href: "/news" } });
    expect(result.current.detail.isNotFound).toBe(false);
    expect(result.current.detail.article?.breadcrumb?.[2].label).toBe(i18n.t(source.titleKey));
  }
  for (const slug of ["missing-article", undefined]) {
    mockSlug = slug;
    rerender();
    expect(result.current.detail).toMatchObject({ article: undefined, isNotFound: true, notFound: { actionHref: "/news", title: i18n.t("NEWS_ARTICLE_NOT_FOUND_TITLE") } });
  }
});

it("handles invalid dates without crashing and retains a calendar date across time zones", () => {
  expect(formatNewsDate("invalid-date", "fr")).toBe("invalid-date");
  expect(formatNewsDate("2026-08-01", "en")).toBe("August 01, 2026");
});
