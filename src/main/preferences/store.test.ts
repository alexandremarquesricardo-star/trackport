import { promises as fs } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PreferencesStore } from "./store";

let userData = "";

vi.mock("electron", () => ({ app: { getPath: () => userData } }));

describe("PreferencesStore support line", () => {
  beforeEach(async () => {
    userData = await fs.mkdtemp(join(tmpdir(), "trackport-prefs-"));
  });

  afterEach(async () => {
    await fs.rm(userData, { recursive: true, force: true });
  });

  it("defaults to not dismissed for files written by older versions", async () => {
    await fs.writeFile(
      join(userData, "preferences.json"),
      JSON.stringify({ profilesByDeviceId: { usb1: "mp3-only" } }),
    );
    const store = new PreferencesStore();
    await store.load();
    expect(store.isSupportLineDismissed()).toBe(false);
    expect(store.getDeviceProfile("usb1")).toBe("mp3-only");
  });

  it("remembers the dismissal across launches", async () => {
    const first = new PreferencesStore();
    await first.load();
    first.dismissSupportLine();
    await first.flush();

    const second = new PreferencesStore();
    await second.load();
    expect(second.isSupportLineDismissed()).toBe(true);
  });
});
