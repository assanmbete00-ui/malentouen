import { Box, Typography } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";

import { ORGANIZATION } from "@constants/organization";

import styles from "./styles";
import type { TopBarProps } from "./types";

export default function TopBar({
  showSocials = false,
  transparent = false,
}: TopBarProps) {
  return (
    <Box component="section" data-public-top-bar sx={styles.container(transparent)}>
      <Box sx={styles.inner}>
        <Box sx={styles.left}>
          <Typography sx={styles.infoItem}>
            <LocationOnOutlinedIcon sx={styles.icon(transparent)} />
            {ORGANIZATION.address}
          </Typography>

          <Typography sx={styles.infoItem}>
            <PhoneOutlinedIcon sx={styles.icon(transparent)} />
            {ORGANIZATION.phone}
          </Typography>

          <Typography sx={styles.infoItem}>
            <MailOutlineOutlinedIcon sx={styles.icon(transparent)} />
            {ORGANIZATION.email}
          </Typography>
        </Box>

        <Box sx={styles.right}>
          <Typography aria-hidden="true" sx={styles.language}>
            FR
          </Typography>

          <Typography aria-hidden="true" sx={{ opacity: 0.5 }}>
            |
          </Typography>

          <Typography aria-hidden="true" sx={styles.language}>
            EN
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}