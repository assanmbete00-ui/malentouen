import { Link as RouterLink } from "react-router-dom";
import MuiButton from "@mui/material/Button";

import styles from "./styles";
import type { ButtonProps } from "./types";

export default function Button({
  appVariant = "primary",
  sx,
  children,
  href,
  ...props
}: ButtonProps) {
  const internal = href?.startsWith("/") && !href.startsWith("//");

  return (
    <MuiButton
      variant="contained"
      disableElevation
      {...props}
      {...(internal ? { component: RouterLink, to: href } : { href })}
      sx={[
        styles.button(appVariant),
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </MuiButton>
  );
}