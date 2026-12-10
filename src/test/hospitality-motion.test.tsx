import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomeMotion } from "@/components/pages/HomeMotion";

const callbacks: IntersectionObserverCallback[] = [];
function setup(reduced: boolean) {
  callbacks.length = 0;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { callbacks.push(callback); }
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  });
  vi.spyOn(window, "matchMedia").mockImplementation(query => ({
    matches: reduced, media: query, onchange: null,
    addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
  }));
  const animate = vi.fn((_frames: Keyframe[] | PropertyIndexedKeyframes, _options?: number | KeyframeAnimationOptions) => ({ cancel: vi.fn(), onfinish: null }));
  vi.stubGlobal("Animation", class {});
  Object.defineProperty(Element.prototype, "animate", { configurable: true, writable: true, value: animate });
  return animate;
}
function enter(target: Element) {
  const callback = callbacks[0];
  if (!callback) throw new Error("Missing intersection observer");
  act(() => callback([{ target, isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
}
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("Hospitality motion", () => {
  it("keeps content visible and does not animate when reduced motion is requested", () => {
    const animate = setup(true);
    const { getByText } = render(<HomeMotion><h2>Stay</h2></HomeMotion>);
    enter(getByText("Stay"));
    expect(animate).not.toHaveBeenCalled();
    expect(getByText("Stay")).toBeVisible();
  });
  it("staggers sibling reveals without animating both parent and child", () => {
    const animate = setup(false);
    const { getByText } = render(<HomeMotion><div><article className="reveal"><h2>First</h2></article><article className="reveal">Second</article></div></HomeMotion>);
    const parent = getByText("First").parentElement;
    if (!parent) throw new Error("Missing article");
    enter(parent); enter(getByText("Second"));
    expect(animate).toHaveBeenCalledTimes(2);
    expect(animate.mock.calls[0]?.[1]).toMatchObject({ delay: 0 });
    expect(animate.mock.calls[1]?.[1]).toMatchObject({ delay: 85 });
  });
});
