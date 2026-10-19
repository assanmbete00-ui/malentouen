import type { SxProps, Theme } from "@mui/material";

import { PUBLIC_HEADER_HEIGHT, PUBLIC_TOP_BAR_HEIGHT } from "@constants/layout";

const root: SxProps<Theme> = {
  position: "relative",
  width: "100%",

  minHeight: {
    xs: "72vh",
    md: "76vh",
    lg: "78vh",
  },

  overflow: "hidden",
  isolation: "isolate",

  display: "flex",
  alignItems: "center",
};

const contentWrapper: SxProps<Theme> = {
  position: "relative",
  zIndex: 2,

  width: "100%",

  minHeight: {
    xs: "72vh",
    md: "76vh",
    lg: "78vh",
  },

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  pt: {
    xs: `calc(${PUBLIC_HEADER_HEIGHT}px + 32px)`,
    md: `calc(${PUBLIC_TOP_BAR_HEIGHT + PUBLIC_HEADER_HEIGHT}px + 36px)`,
  },

  pb: {
    xs: 6,
    md: 8,
  },
};

const contentInner: SxProps<Theme> = {
  width: "100%",
  maxWidth: "1320px",
  mx: "auto",

  px: {
    xs: 2,
    sm: 3,
    md: 5,
    lg: 7,
  },
};

export default {
  root,
  contentWrapper,
  contentInner,
};
