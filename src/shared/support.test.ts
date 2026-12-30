import { describe, expect, it } from "vitest";
import { shouldShowSupportLine } from "./support";

describe("shouldShowSupportLine", () => {
  const success = { copiedCount: 12, failedCount: 0, dismissed: false };

  it("shows after a clean sync that copied files", () => {
    expect(shouldShowSupportLine(success)).toBe(true);
  });

  it("stays hidden once dismissed", () => {
    expect(shouldShowSupportLine({ ...success, dismissed: true })).toBe(false);
  });

  it("stays hidden when any file failed", () => {
    expect(shouldShowSupportLine({ ...success, failedCount: 1 })).toBe(false);
  });

  it("stays hidden when nothing was copied", () => {
    expect(shouldShowSupportLine({ ...success, copiedCount: 0 })).toBe(false);
  });
});
