import FooterSection from "../footer_section";
import { Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import styles from "./styles";
import type { FooterNavigationProps } from "./types";

export default function FooterNavigation({
  items,
  title,
}: FooterNavigationProps) {
  return (
    <FooterSection title={title}>
      {items.map((item) => (
        item.external ? (
          <Box component="a" key={item.id} href={item.path}
            target="_blank" rel="noopener noreferrer"
            aria-current={item.active ? "page" : undefined} sx={styles.link}>
            {item.label}
          </Box>
        ) : (
          <Box component={RouterLink} key={item.id} to={item.path}
            aria-current={item.active ? "page" : undefined} sx={styles.link}>
            {item.label}
          </Box>
        )
      ))}
    </FooterSection>
  );
}
