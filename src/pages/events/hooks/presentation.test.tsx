import { act, renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { EVENTS } from "../../../data/events";
import { formatEventDate, formatEventTime, selectPageEvents } from "../../../data/events/transformations";
import type { EventSource } from "../../../data/events/types";
import useEvents from "./use_events";
import useHomeEvents from "../../home/sub_components/events/hooks/use_events";

jest.mock("@data/events", () => require("../../../data/events"), { virtual: true });
jest.mock("@hooks/use_translate", () => ({ __esModule: true, default: require("../../../hooks/use_translate").default }), { virtual: true });
jest.mock("@assets/images/home/gallery/ceremony.png", () => require("../../../assets/images/home/gallery/ceremony.png"), { virtual: true });
jest.mock("@assets/images/home/gallery/palace.png", () => require("../../../assets/images/home/gallery/palace.png"), { virtual: true });
jest.mock("@assets/images/cultures/traditions/ceremonie.png", () => require("../../../assets/images/cultures/traditions/ceremonie.png"), { virtual: true });
jest.mock("@assets/images/events/banner/banner.png", () => require("../../../assets/images/events/banner/banner.png"), { virtual: true });

const originalEvents = [...EVENTS];
beforeEach(() => { jest.useFakeTimers(); jest.setSystemTime(new Date(2026, 9, 19, 12)); });
afterEach(() => { EVENTS.splice(0, EVENTS.length, ...originalEvents); jest.useRealTimers(); });

it("preserves Home source order and Events classification while reacting to i18next", async () => {
  const i18n = createInstance();
  await i18n.init({ lng: "fr", fallbackLng: "fr", resources: { fr: { translation: {} }, en: { translation: {} } } });
  const wrapper = ({ children }: PropsWithChildren) => <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
  EVENTS.push({ ...originalEvents[0], id: "invalid", date: "invalid-date" });
  const { result } = renderHook(() => ({ home: useHomeEvents(), page: useEvents() }), { wrapper });
  expect(result.current.home.items.map((item) => item.id)).toEqual(["festival", "council", "culture", "invalid"]);
  expect(result.current.home.items[0]).toMatchObject({ date: "12 août 2026", time: "09:00", href: "/events", dateTime: "2026-08-12" });
  expect(result.current.home.items[3].date).toBe("invalid-date");
  expect(result.current.page.upcoming.items.map((item) => item.id)).toEqual(["culture"]);
  expect(result.current.page.past.items.map((item) => item.id)).toEqual(["council", "festival"]);
  expect(result.current.page.upcoming.items[0]).toMatchObject({ date: "5 novembre 2026", time: "08:30" });
  expect(result.current.page.past.items[0]).not.toHaveProperty("time");
  await act(async () => { await i18n.changeLanguage("en"); });
  expect(result.current.home.items[0]).toMatchObject({ date: "August 12, 2026", time: "09:00" });
  expect(result.current.page.upcoming.items[0]).toMatchObject({ date: "November 5, 2026", time: "08:30 AM" });
  expect(result.current.page.agenda.items).toEqual(result.current.page.upcoming.items);
});

it("classifies today by calendar day, sorts dates then times, and retains exact ties without mutating input", () => {
  const event = (id: string, date: string, startTime: string): EventSource => ({ ...originalEvents[0], id, date, startTime });
  const source = [
    event("future", "2026-10-20", "09:00"),
    event("today-late", "2026-10-19", "16:00"),
    event("today-early", "2026-10-19", "08:00"),
    event("tie", "2026-10-19", "08:00"),
    event("old", "2026-10-17", "18:00"),
    event("yesterday-early", "2026-10-18", "08:00"),
    event("yesterday-late", "2026-10-18", "18:00"),
    event("past-tie", "2026-10-18", "18:00"),
    event("invalid", "invalid", "10:00"),
  ];
  const before = [...source];
  const selected = selectPageEvents(source, new Date(2026, 9, 19, 12));
  expect(selected.upcoming.map((item) => item.id)).toEqual(["today-early", "tie", "today-late", "future"]);
  expect(selected.past.map((item) => item.id)).toEqual(["yesterday-late", "past-tie", "yesterday-early", "old"]);
  expect(source).toEqual(before);
});

it.each(["fr", "en"])("formats date and time ranges safely in %s", (language) => {
  const day = new Date(2026, 10, 5, 8, 30);
  const end = new Date(2026, 10, 5, 14, 15);
  const formatter = new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit" });
  expect(formatEventTime("2026-11-05", "08:30", language, "14:15")).toBe(`${formatter.format(day)} – ${formatter.format(end)}`);
  expect(formatEventDate("invalid", language)).toBe("invalid");
  expect(formatEventTime("invalid", "08:30", language, "14:15")).toBe("08:30 – 14:15");
  expect(formatEventTime("2026-11-05", "invalid", language)).toBe("invalid");
});
