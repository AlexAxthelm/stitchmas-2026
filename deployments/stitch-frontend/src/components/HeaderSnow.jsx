import { useIsFestive } from "../config/festive";
import "./HeaderSnow.css";

// Decorative snowfall behind the app header. Render it as the header's first
// child, inside a positioned header, so the header's content paints above it.
export default function HeaderSnow() {
  const isFestive = useIsFestive();

  if (!isFestive) {
    return null;
  }

  return (
    <div
      className="stitchmas-snow"
      aria-hidden="true"
      data-testid="header-snow"
    />
  );
}
