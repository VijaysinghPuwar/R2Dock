import { useQueryClient } from "@tanstack/react-query";
import { connectionSetActive, errorMessage } from "../../ipc/commands";
import { qk } from "../../app/queries";
import { useNavStore, type View } from "../../app/navStore";
import { toast } from "../../components/toastStore";
import { useBrowserStore } from "../browser/browserStore";

/** Make a connection active and return to its bucket list. */
export function useSwitchConnection() {
  const client = useQueryClient();
  return async (id: string) => {
    try {
      await connectionSetActive(id);
      await client.invalidateQueries({ queryKey: qk.connections });
      forgetLocation("buckets");
    } catch (e) {
      toast.danger(errorMessage(e));
    }
  };
}

/**
 * Drop the open bucket, selection, and back/forward history, then show
 * `view`. Used when the active connection changes or is removed, so a
 * bucket of one account never opens under another account.
 */
export function forgetLocation(view: View) {
  useBrowserStore.getState().resetForLocation();
  useNavStore.getState().reset(view);
}
