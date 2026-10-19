import { renderHook } from "@testing-library/react";
import { EVENTS } from "../../../data/events";
import useEvents from "./use_events";

jest.mock("@data/events", () => require("../../../data/events"), { virtual: true });
jest.mock("@hooks/use_translate", () => ({
  __esModule: true,
  default: () => ({ translate: (key: string) => key, currentLanguage: "fr" }),
}), { virtual: true });
jest.mock("@assets/images/home/gallery/ceremony.png", () => require("../../../assets/images/home/gallery/ceremony.png"), { virtual: true });
jest.mock("@assets/images/home/gallery/palace.png", () => require("../../../assets/images/home/gallery/palace.png"), { virtual: true });
jest.mock("@assets/images/cultures/traditions/ceremonie.png", () => require("../../../assets/images/cultures/traditions/ceremonie.png"), { virtual: true });
jest.mock("@assets/images/events/banner/banner.png", () => require("../../../assets/images/events/banner/banner.png"), { virtual: true });

describe("event presentation", () => {
  const originalEvents = [...EVENTS];

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 9, 19, 12));
  });
  afterEach(() => {
    EVENTS.splice(0, EVENTS.length, ...originalEvents);
    jest.useRealTimers();
  });

  it("preserves existing images and chronological sections", () => {
    const { result } = renderHook(() => useEvents());
    expect(result.current.upcoming.items.map((item) => [item.id, item.image])).toEqual([
      ["culture", "ceremonie.png"],
    ]);
    expect(result.current.past.items.map((item) => [item.id, item.image])).toEqual([
      ["council", "palace.png"], ["festival", "ceremony.png"],
    ]);
    expect(result.current.agenda.items).toEqual(result.current.upcoming.items);
  });

  it("represents an unmapped image as absent without borrowing another event's media", () => {
    EVENTS.push({ ...originalEvents[0], id: "unmapped", slug: "unmapped-test-event" });
    const { result } = renderHook(() => useEvents());
    expect(result.current.past.items.find((item) => item.id === "unmapped")?.image).toBe("");
  });
});
