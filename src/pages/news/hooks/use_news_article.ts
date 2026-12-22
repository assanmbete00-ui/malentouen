import { useParams } from "react-router-dom";

import useTranslate from "@hooks/use_translate";

import { getNewsArticleBySlug } from "../data";
import { toNewsArticle } from "../transformations";
import type { NewsArticleItem } from "../types";

export type UseNewsArticleResult = {
  article: NewsArticleItem | undefined;
  isNotFound: boolean;
  notFound: {
    title: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  };
};

export default function useNewsArticle(): UseNewsArticleResult {
  const { slug } = useParams<{ slug: string }>();
  const { translate, currentLanguage } = useTranslate();
  const source = slug ? getNewsArticleBySlug(slug) : undefined;
  const notFound = {
    title: translate("NEWS_ARTICLE_NOT_FOUND_TITLE"),
    description: translate("NEWS_ARTICLE_NOT_FOUND_DESCRIPTION"),
    actionLabel: translate("NEWS_ARTICLE_NOT_FOUND_BACK"),
    actionHref: "/news",
  };

  if (!source) {
    return { article: undefined, isNotFound: true, notFound };
  }

  const article = toNewsArticle(source, translate, currentLanguage);
  const backLabel = translate("NEWS_ARTICLE_NOT_FOUND_BACK");

  return {
    isNotFound: false,
    notFound,
    article: {
      ...article,
      breadcrumb: [
        { label: translate("NAVIGATION_HOME"), href: "/" },
        { label: translate("NAVIGATION_NEWS"), href: "/news" },
        { label: article.title },
      ],
      action: {
        label: backLabel,
        href: "/news",
      },
    },
  };
}
