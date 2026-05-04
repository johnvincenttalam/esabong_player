const STORAGE_KEY = "pulseplay-debug";

function readUrlFlag(): "on" | "off" | null {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get("dev");
  if (value === "1") return "on";
  if (value === "0") return "off";
  return null;
}

function readStored(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

const urlFlag = readUrlFlag();
if (urlFlag === "on") {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // ignore
  }
} else if (urlFlag === "off") {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export const isDebugMode =
  import.meta.env.DEV || urlFlag === "on" || (urlFlag !== "off" && readStored());
