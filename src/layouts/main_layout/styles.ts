import type { SxProps, Theme } from "@mui/material";

import { PUBLIC_HEADER_HEIGHT, PUBLIC_TOP_BAR_HEIGHT } from "@constants/layout";

const root: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  minHeight: "100vh",
};

const content: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
  width: "100%",
};

const main = (overlayHeader: boolean): SxProps<Theme> => ({
  flex: 1,
  width: "100%",
  overflowX: "hidden",
  overflowY: "visible",

  pt: overlayHeader
    ? 0
    : {
        xs: `${PUBLIC_HEADER_HEIGHT}px`,
        md: `${PUBLIC_TOP_BAR_HEIGHT + PUBLIC_HEADER_HEIGHT}px`,
      },
});

export default {
  root,
  content,
  main,
};
