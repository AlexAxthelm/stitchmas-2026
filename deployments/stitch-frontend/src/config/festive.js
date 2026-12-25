import { useConfig } from "./useConfig";

export function isProductionEnv(appEnv) {
  const normalized = (appEnv ?? "").trim().toLowerCase();
  return normalized === "production" || normalized === "prod";
}

// Festive touches follow the environment banner: they show wherever it shows,
// and never in production or when no environment is configured.
export function useIsFestive() {
  const { appEnv } = useConfig();
  return (appEnv ?? "").trim() !== "" && !isProductionEnv(appEnv);
}
