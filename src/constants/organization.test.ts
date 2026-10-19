import { renderHook } from "@testing-library/react";
import { ORGANIZATION } from "./organization";
import useHomeContact from "../pages/home/sub_components/contact_section/hooks/use_contact";
import useContact from "../pages/contact/hooks/use_contact";
import useFooter from "../components/footer/hooks/use_footer";
import fr from "../../public/locales/fr/translate.json";
import en from "../../public/locales/en/translate.json";

jest.mock("@constants/organization", () => require("./organization"), { virtual: true });
jest.mock("@constants/navigation", () => require("./navigation"), { virtual: true });
jest.mock("@constants/socials", () => require("./socials"), { virtual: true });
jest.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/" }) }), { virtual: true });
jest.mock("@hooks/use_translate", () => ({
  __esModule: true,
  default: () => ({ translate: (key: string) => `translated:${key}` }),
}), { virtual: true });
jest.mock("@assets/logo/malentouen-logo.svg", () => require("../assets/logo/malentouen-logo.svg"), { virtual: true });
jest.mock("@assets/logo/malentouen-logo-light.svg", () => require("../assets/logo/malentouen-logo-light.svg"), { virtual: true });
jest.mock("@assets/images/history/history.png", () => require("../assets/images/history/history.png"), { virtual: true });

describe("institutional contact source", () => {
  it("shares the confirmed values between Home, Contact and Footer", () => {
    const home = renderHook(() => useHomeContact()).result.current;
    const contact = renderHook(() => useContact()).result.current;
    const footer = renderHook(() => useFooter()).result.current;

    expect(ORGANIZATION.email).toBe("contact@malentouen.org");
    expect(ORGANIZATION.address).toBe("Malentouen, département du Noun, région de l’Ouest, Cameroun");
    for (const [id, value] of [
      ["location", ORGANIZATION.address],
      ["phone", ORGANIZATION.phone],
      ["email", ORGANIZATION.email],
    ]) {
      expect(home.items.find((item) => item.id === id)?.value).toBe(value);
      expect(contact.channels.items.find((item) => item.id === id)?.value).toBe(value);
    }
    expect(footer.contact).toMatchObject({
      address: ORGANIZATION.address,
      phone: ORGANIZATION.phone,
      email: ORGANIZATION.email,
      website: ORGANIZATION.website,
    });
    expect(contact.location.address).toBe(ORGANIZATION.address);
    expect(contact.channels.items.find((item) => item.id === "email")?.href).toBe(`mailto:${ORGANIZATION.email}`);
  });

  it("keeps labels and opening hours translatable without duplicate coordinates", () => {
    const home = renderHook(() => useHomeContact()).result.current;
    expect(home.items.find((item) => item.id === "email")?.label).toBe("translated:HOME_CONTACT_EMAIL_LABEL");
    expect(home.items.find((item) => item.id === "hours")?.value).toBe("translated:HOME_CONTACT_HOURS_VALUE");
    for (const translations of [fr, en]) {
      for (const key of ["HOME_CONTACT_LOCATION_VALUE", "HOME_CONTACT_PHONE_VALUE", "HOME_CONTACT_EMAIL_VALUE"]) {
        expect(translations).not.toHaveProperty(key);
      }
      expect(translations.HOME_CONTACT_HOURS_VALUE).toBeTruthy();
      expect(translations.HOME_CONTACT_EMAIL_LABEL).toBeTruthy();
    }
  });
});
