import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import UnauthorizedPage from "./index";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }), { virtual: true });
jest.mock("@hooks/use_translate", () => ({ __esModule: true, default: () => ({ translate: (key: string) => key }) }), { virtual: true });
jest.mock("@components/dialog", () => ({ __esModule: true, default: ({ children, actions }: { children: ReactNode; actions: ReactNode }) => <div>{children}{actions}</div> }), { virtual: true });
jest.mock("@components/button", () => ({ __esModule: true, default: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <button onClick={onClick}>{children}</button> }), { virtual: true });

it("returns to the existing login route through React Router while preserving the return URL", () => {
  render(<UnauthorizedPage />);
  fireEvent.click(screen.getByRole("button", { name: "back_to_login" }));
  expect(mockNavigate).toHaveBeenCalledWith(
    `/admin/login?redirectUrl=${encodeURIComponent(window.location.pathname + window.location.search)}`,
    { replace: true },
  );
});
