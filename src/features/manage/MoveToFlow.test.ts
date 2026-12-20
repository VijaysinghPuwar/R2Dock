import { describe, expect, it } from "vitest";
import { destError, normalizeDest } from "./MoveToFlow";

describe("destError", () => {
  it("rejects a move into the folder the items are already in", () => {
    expect(destError("photos/", { keys: ["photos/a.jpg", "photos/b.jpg"], prefixes: [] })).toBe(
      "The items are already in this folder.",
    );
    expect(destError("", { keys: ["readme.txt"], prefixes: ["docs/"] })).toBe("The items are already in this folder.");
  });

  it("judges each item by its own folder, not the folder being browsed", () => {
    // A whole-bucket search at the root: the result lives in covers/.
    expect(destError("", { keys: ["covers/a.jpg"], prefixes: [] })).toBeNull();
    expect(destError("covers/", { keys: ["covers/a.jpg"], prefixes: [] })).toBe("The items are already in this folder.");
  });

  it("allows a destination that only some items are already in", () => {
    expect(destError("a/", { keys: ["a/x.txt", "b/y.txt"], prefixes: [] })).toBeNull();
  });

  it("rejects a folder moved into itself", () => {
    expect(destError("a/b/c/", { keys: [], prefixes: ["a/b/"] })).toBe("A folder cannot be moved into itself.");
  });

  it("rejects relative path segments", () => {
    expect(destError("a/../b/", { keys: ["x.txt"], prefixes: [] })).toBe("Use a plain folder path.");
  });
});

describe("normalizeDest", () => {
  it("returns the root or a prefix ending in a slash", () => {
    expect(normalizeDest("  /")).toBe("");
    expect(normalizeDest("/a/b")).toBe("a/b/");
    expect(normalizeDest("a/")).toBe("a/");
  });
});
