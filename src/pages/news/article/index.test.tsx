import { render, screen } from "@testing-library/react";
import NewsArticle from "./index";
import useNewsArticle from "../hooks/use_news_article";

jest.mock("../hooks/use_news_article", () => ({ __esModule: true, default: jest.fn() }));
jest.mock("@layouts/main_layout", () => ({
  __esModule: true,
  default: ({ children, headerMode = "solid" }: { children: React.ReactNode; headerMode?: string }) =>
    <main data-testid="layout" data-mode={headerMode}>{children}</main>,
}), { virtual: true });
jest.mock("./sub_components/article_header", () => () => <div>Banner</div>);
jest.mock("./sub_components/article_content", () => () => <div>Article</div>);
jest.mock("./sub_components/article_not_found", () => () => <div>Not found</div>);

it("selects a solid layout synchronously for missing articles", () => {
  jest.mocked(useNewsArticle).mockReturnValue({ article: undefined, isNotFound: true,
    notFound: { title: "", description: "", actionLabel: "", actionHref: "/news" } });
  render(<NewsArticle />);
  expect(screen.getByTestId("layout").getAttribute("data-mode")).toBe("solid");
  expect(screen.queryByText("Banner")).toBeNull();
});

it("allows overlay only when an article and its banner are rendered", () => {
  jest.mocked(useNewsArticle).mockReturnValue({
    article: { image: "image.jpg", imageAlt: "", category: { label: "" }, title: "", excerpt: "" },
    isNotFound: false, notFound: { title: "", description: "", actionLabel: "", actionHref: "/news" },
  } as ReturnType<typeof useNewsArticle>);
  render(<NewsArticle />);
  expect(screen.getByTestId("layout").getAttribute("data-mode")).toBe("overlay");
  expect(screen.getByText("Banner")).toBeTruthy();
});
