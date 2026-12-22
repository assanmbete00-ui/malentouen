import { type ReactNode, type ComponentType } from "react";
import { Box } from "@mui/material";

import Container from "@components/container";
import Header from "@components/header";
import Footer from "@components/footer";
import ScrollToTop from "@components/scroll_to_top";

import type { PublicHeaderMode } from "@constants/layout";

import BaseLayout from "@layouts/base_layout";

import styles from "./styles";

type MainLayoutProps = {
  children: ReactNode;
  FooterComponent?: ComponentType;
  bgColor?: "primary" | "secondary";
  disableContainer?: boolean;
  headerMode?: PublicHeaderMode;
};

export default function MainLayout({
  children,
  FooterComponent = Footer,
  bgColor = "secondary",
  disableContainer = false,
  headerMode = "solid",
}: MainLayoutProps) {
  const overlayHeader = headerMode === "overlay";

  const pageContent = disableContainer ? children : <Container>{children}</Container>;

  const content = (
    <Box sx={styles.root}>
      <Header mode={headerMode} />

      <Box component="main" tabIndex={-1} sx={styles.main(overlayHeader)}>
        {pageContent}
      </Box>

      <FooterComponent />
    </Box>
  );

  return (
    <BaseLayout bgColor={bgColor}>
      <ScrollToTop />

      {content}
    </BaseLayout>
  );
}
