import { useCallback, useEffect, useState } from "react";

export interface UseSupportLineResult {
  dismissed: boolean;
  dismiss: () => void;
}

/**
 * Whether the user has permanently dismissed the support line. Starts as
 * dismissed until the stored value loads, so it can't flash up for someone
 * who already closed it.
 */
export function useSupportLine(): UseSupportLineResult {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    let mounted = true;
    void window.api.preferences
      .isSupportLineDismissed()
      .then((stored) => {
        if (mounted) setDismissed(stored);
      })
      .catch(() => {
        // Unknown state: stay hidden rather than nag.
      });
    return () => {
      mounted = false;
    };
  }, []);

  const dismiss = useCallback((): void => {
    setDismissed(true);
    void window.api.preferences.dismissSupportLine();
  }, []);

  return { dismissed, dismiss };
}
