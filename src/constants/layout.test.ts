import { unstable_styleFunctionSx as resolveSx } from "@mui/system";
import theme from "./theme";
import header from "../components/header/styles";
import topBar from "../components/header/sub_components/top_bar/styles";
import banner from "../components/page_banner/styles";
import mainLayout from "../layouts/main_layout/styles";
import hero from "../pages/home/sub_components/hero/styles";
import { HEADER_CONFIG } from "../components/header/config/header_config";

jest.mock("@constants/layout", () => require("./layout"), { virtual: true });

describe("shared public header dimensions", () => {
  it("preserves regular, compact and responsive top-bar heights", () => {
    expect(resolveSx({ theme, sx: header.main(false, false) })).toMatchObject({ height: 88 });
    expect(resolveSx({ theme, sx: header.main(true, true) })).toMatchObject({ height: 72 });
    expect(resolveSx({ theme, sx: topBar.container(false) })).toMatchObject({
      minHeight: 40,
      "@media (min-width:0px)": { display: "none" },
      "@media (min-width:900px)": { display: "flex" },
    });
    expect(HEADER_CONFIG).toMatchObject({
      HEADER_HEIGHT: 88, COMPACT_HEADER_HEIGHT: 72, TOP_BAR_HEIGHT: 40,
    });
  });

  it("preserves mobile and desktop offsets for banners, hero and main layout", () => {
    expect(resolveSx({ theme, sx: banner.container })).toMatchObject({
      "@media (min-width:0px)": { paddingTop: "calc(88px + 40px)" },
      "@media (min-width:900px)": { paddingTop: "calc(128px + 48px)" },
    });
    expect(resolveSx({ theme, sx: hero.contentWrapper })).toMatchObject({
      "@media (min-width:0px)": { paddingTop: "calc(88px + 32px)" },
      "@media (min-width:900px)": { paddingTop: "calc(128px + 36px)" },
    });
    expect(resolveSx({ theme, sx: mainLayout.main(false) })).toMatchObject({
      "@media (min-width:0px)": { paddingTop: "88px" },
      "@media (min-width:900px)": { paddingTop: "128px" },
    });
    expect(resolveSx({ theme, sx: mainLayout.main(true) })).toMatchObject({ paddingTop: "0px" });
  });
});
