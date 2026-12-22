import { unstable_styleFunctionSx as resolveSx } from "@mui/system";
import theme from "../../../../constants/theme";
import styles from "./styles";

it("applies the existing mobile spacing through a valid xs breakpoint", () => {
  const result = resolveSx({ theme, sx: styles.grid });
  expect(result).toMatchObject({
    "@media (min-width:0px)": { gap: "16px", gridTemplateColumns: "1fr" },
    "@media (min-width:600px)": { gridTemplateColumns: "repeat(2, 1fr)" },
    "@media (min-width:900px)": { gap: "32px", gridTemplateColumns: "repeat(3, 1fr)" },
  });
  expect(result).not.toHaveProperty("sx");
});
