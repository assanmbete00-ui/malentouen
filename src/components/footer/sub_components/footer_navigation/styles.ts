import type { SxProps, Theme } from "@mui/material";

const link: SxProps<Theme> = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  py: 0.5,
  color: "inherit",
  fontSize: 14,
  fontWeight: 500,
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: (theme) => theme.transitions.create(["color", "background-color", "opacity"], { duration: 250 }),
  "&:hover": { color: "secondary.main" },
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "secondary.main",
    outlineOffset: 2,
  },
};

export default { link };
