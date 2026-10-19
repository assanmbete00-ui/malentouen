import { renderHook } from "@testing-library/react";
import { PARTNERS, PARTNERS_ASSETS } from "./index";
import useHomePartners from "../../pages/home/sub_components/partners/hooks/use_partners";
import usePartners from "../../pages/partners/hooks/use_partners";

jest.mock("@data/partners", () => require("./index"), { virtual: true });
jest.mock("@hooks/use_translate", () => ({
  __esModule: true,
  default: () => ({ translate: (key: string) => key }),
}), { virtual: true });
jest.mock("@assets/images/home/partners/institutions_local.png", () => require("../../assets/images/home/partners/institutions_local.png"), { virtual: true });
jest.mock("@assets/images/home/partners/cultural_association.png", () => require("../../assets/images/home/partners/cultural_association.png"), { virtual: true });
jest.mock("@assets/images/home/partners/community_leaders.png", () => require("../../assets/images/home/partners/community_leaders.png"), { virtual: true });
jest.mock("@assets/images/home/partners/development_actor.png", () => require("../../assets/images/home/partners/development_actor.png"), { virtual: true });
jest.mock("@assets/images/home/partners/clv.png", () => require("../../assets/images/home/partners/clv.png"), { virtual: true });
jest.mock("@assets/images/about/banner.jpg", () => require("../../assets/images/about/banner.jpg"), { virtual: true });

describe("shared partner media", () => {
  it("resolves every existing partner to its original media", () => {
    expect(PARTNERS.map((partner) => PARTNERS_ASSETS[partner.imageKey])).toEqual([
      "institutions_local.png", "cultural_association.png", "community_leaders.png",
      "development_actor.png", "clv.png",
    ]);
  });

  it("supplies identical partners and translated labels to Home and Partners", () => {
    const home = renderHook(() => useHomePartners());
    const page = renderHook(() => usePartners());
    expect(home.result.current.items).toEqual(page.result.current.directory.items);
    expect(home.result.current.items.map((item) => item.name)).toEqual(
      PARTNERS.map((partner) => partner.nameKey),
    );
  });
});
