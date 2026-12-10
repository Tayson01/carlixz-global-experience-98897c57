import { describe, expect, it } from "vitest";
import { bookedNights, fullyBooked } from "./ical";

describe("ical availability", () => {
  it("blocks nights from start up to but excluding end", () => {
    const n = bookedNights("BEGIN:VEVENT\nDTSTART;VALUE=DATE:20261230\nDTEND;VALUE=DATE:20270102\nEND:VEVENT");
    expect([...n]).toEqual(["2026-12-30", "2026-12-31", "2027-01-01"]);
  });
  it("marks a night booked only when all rooms are booked", () => {
    expect(fullyBooked([new Set(["2026-12-20", "2026-12-21"]), new Set(["2026-12-21"])])).toEqual(["2026-12-21"]);
  });
});
