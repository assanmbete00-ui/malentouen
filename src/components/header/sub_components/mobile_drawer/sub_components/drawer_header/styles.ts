import type { SxProps, Theme } from "@mui/material";

const container: SxProps<Theme> = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  px: 3,
  py: 4,
  borderBottom: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
};

const logo: SxProps<Theme> = {
  mb: 2,
};

const title: SxProps<Theme> = {
  fontWeight: 700,
  color: "text.primary",
  lineHeight: 1.3,
};

const subtitle: SxProps<Theme> = {
  mt: 1,
  color: "text.secondary",
  fontSize: 13,
  lineHeight: 1.6,
};

const closeButton: SxProps<Theme> = {
  position: "absolute",
  top: 4,
  right: 4,
  width: 44,
  height: 44,
  color: "text.primary",
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "primary.main",
    outlineOffset: 2,
  },
};

export default {
  closeButton,
  container,
  logo,
  title,
  subtitle,
};