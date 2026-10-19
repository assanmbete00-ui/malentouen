import { act, renderHook } from "@testing-library/react";
import { useTheme } from "@mui/material/styles";
import { unstable_styleFunctionSx as resolveSx } from "@mui/system";

import publicTheme from "../../constants/theme";
import AdminThemeProvider, { useAdminTheme } from "../../theme/AdminThemeProvider";
import { root as pageHeader } from "../../components/admin_page_header/styles";
import { navItem } from "../../layouts/admin_layout/sub_components/admin_sidebar/styles";
import { drawer } from "../../layouts/admin_layout/sub_components/admin_drawer/styles";
import { root as topbar } from "../../layouts/admin_layout/sub_components/admin_topbar/styles";
import { actionItem, root as quickActions } from "../../pages/admin/dashboard/sub_components/quick_actions/styles";

// CRA's Jest resolver does not inherit the webpack aliases. Forward to the real modules.
jest.mock("@design/tokens/spacing", () => require("./spacing"), { virtual: true });
jest.mock("@design/tokens/radius", () => require("./radius"), { virtual: true });
jest.mock("@design/tokens/motion", () => require("./motion"), { virtual: true });
jest.mock("@design/tokens/layout", () => require("./layout"), { virtual: true });
jest.mock("@constants/admin_colors", () => require("../../constants/admin_colors"), { virtual: true });

describe("RHDS pixel tokens in MUI sx", () => {
  it.each(["public", "admin-light", "admin-dark"])(
    "preserves pixel dimensions and intentional theme scales with %s",
    (variant) => {
      let theme = publicTheme;

      if (variant !== "public") {
        const { result } = renderHook(
          () => ({ theme: useTheme(), admin: useAdminTheme() }),
          { wrapper: AdminThemeProvider },
        );

        if (variant === "admin-dark") {
          act(() => result.current.admin.setUserMode("dark"));
        }

        theme = result.current.theme;
        expect(theme.palette.mode).toBe(variant === "admin-dark" ? "dark" : "light");
      }

      expect(resolveSx({ theme, sx: pageHeader })).toMatchObject({
        "@media (min-width:0px)": { gap: "16px", marginBottom: "24px" },
        "@media (min-width:600px)": { gap: "24px" },
        "@media (min-width:900px)": { marginBottom: "32px" },
      });

      for (const active of [false, true]) {
        expect(resolveSx({ theme, sx: navItem(active) })).toMatchObject({
          borderRadius: "10px",
          gap: "12px",
          paddingLeft: "12px",
          paddingTop: "8px",
        });
      }

      expect(resolveSx({ theme, sx: actionItem })).toMatchObject({
        borderRadius: "10px",
        gap: "12px",
        paddingTop: "10px",
      });
      expect(resolveSx({ theme, sx: quickActions })).toMatchObject({
        borderRadius: variant === "public" ? 28 : 20,
        "@media (min-width:0px)": { padding: "20px" },
        "@media (min-width:900px)": { padding: "24px" },
      });
      expect(resolveSx({ theme, sx: drawer })).toMatchObject({
        "& .MuiDrawer-paper": { width: 248, transition: "transform 250ms ease" },
      });
      expect(resolveSx({ theme, sx: topbar })).toMatchObject({
        height: 68,
        minHeight: 68,
        zIndex: 10,
        flexShrink: 0,
      });
    },
  );
});
