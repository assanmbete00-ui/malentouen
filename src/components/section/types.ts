import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";
import type { ContainerSize } from "@components/container/types";

export type SectionVariant = "default" | "paper" | "primary" | "secondary";
export type SectionSpacing = "compact" | "default" | "spacious";

export type SectionContainerSize = ContainerSize;

export type SectionProps = {
  children: ReactNode;
  id?: string;
  variant?: SectionVariant;
  spacing?: SectionSpacing;
  containerSize?: SectionContainerSize;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
};
