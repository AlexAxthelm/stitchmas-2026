import { useEffect } from "react";
import { useIsFestive } from "../config/festive";

// Sets the browser tab title. Callers pass the page-specific portion
// (e.g. "Resources"); the app name suffix is applied here so the format
// stays consistent across routes. Outside production the suffix carries a
// small tree for the holidays.
export function useDocumentTitle(title) {
  const appName = useIsFestive() ? "Stitch 🎄" : "Stitch";

  useEffect(() => {
    document.title = title ? `${title} - ${appName}` : appName;
  }, [title, appName]);
}
