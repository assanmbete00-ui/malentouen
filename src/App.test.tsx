import { act, render, renderHook, screen } from "@testing-library/react";
import App from "./App";
import AuthProvider from "./contexts/auth/auth_provider";
import useAuth from "./hooks/use_auth";

jest.mock("@constants/theme", () => require("./constants/theme"), { virtual: true });
jest.mock("@contexts/auth/auth_provider", () => require("./contexts/auth/auth_provider"), { virtual: true });
jest.mock("@contexts/auth/auth_context", () => require("./contexts/auth/auth_context"), { virtual: true });
jest.mock("@navigations/router", () => ({ __esModule: true, default: {} }), { virtual: true });
jest.mock("react-toastify", () => ({ ToastContainer: () => null }));
// The router probe consumes the real AuthContext without starting browser navigation.
jest.mock("react-router-dom", () => ({
  RouterProvider: () => {
    const auth = require("./hooks/use_auth").default();
    return <div data-testid="router-auth">{auth.isAuthenticated ? "authenticated" : "anonymous"}</div>;
  },
}), { virtual: true });

describe("application providers", () => {
  it("mounts the router inside the preserved AuthProvider", () => {
    render(<App />);
    expect(screen.getByTestId("router-auth").textContent).toBe("anonymous");
  });

  it("keeps the preparatory authentication behavior without creating a session", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await act(async () => {
      await result.current.login({ email: "visitor@example.invalid", password: "synthetic-test-value" });
    });
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    act(() => result.current.logout());
    expect(result.current.user).toBeNull();
  });
});
