export const SPONSOR_URL = "https://github.com/sponsors/alexandremarquesricardo-star";

/**
 * Whether to show the "support TrackPort" line on the sync summary. Only
 * after a sync that copied something and had no failures — never next to an
 * error, and never again once the user has dismissed it.
 */
export function shouldShowSupportLine(input: {
  copiedCount: number;
  failedCount: number;
  dismissed: boolean;
}): boolean {
  return !input.dismissed && input.failedCount === 0 && input.copiedCount > 0;
}
