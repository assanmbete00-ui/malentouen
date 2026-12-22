import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Box, IconButton, Typography } from "@mui/material";

import Logo from "@components/logo";
import { ORGANIZATION } from "@constants/organization";

import styles from "./styles";
import type { DrawerHeaderProps } from "./types";

export default function DrawerHeader({ onClose, closeLabel }: DrawerHeaderProps) {
  return (
    <Box sx={styles.container}>
      <IconButton aria-label={closeLabel} onClick={onClose} sx={styles.closeButton}>
        <CloseRoundedIcon />
      </IconButton>
      <Box sx={styles.logo}>
        <Logo />
      </Box>

      <Typography variant="h6" sx={styles.title}>
        {ORGANIZATION.fullName}
      </Typography>

      <Typography sx={styles.subtitle}>
        {ORGANIZATION.slogan}
      </Typography>
    </Box>
  );
}