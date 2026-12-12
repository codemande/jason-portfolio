// Device capability checks and the "lite" switch used by the background and the cursor.
// Lite mode swaps the animated WebGL background for a static gradient, turns off blur effects
// and the custom cursor. It starts on weak devices and also switches on at runtime if the
// animation cannot keep up.

function forced() {
  try {
    return new URLSearchParams(window.location.search).get("perf");
  } catch {
    return null;
  }
}

export function startsLite() {
  const f = forced();
  if (f === "lite") return true;
  if (f === "full") return false;
  const c = navigator.connection;
  if (c && c.saveData) return true;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return true;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return true;
  return false;
}

// Mid-range devices start at a smaller render size.
export function startsReduced() {
  if (forced() === "full") return false;
  return (
    (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
  );
}

export function isLite() {
  return document.documentElement.classList.contains("perf-lite");
}

export function enterLite() {
  if (isLite()) return;
  document.documentElement.classList.add("perf-lite");
  window.dispatchEvent(new Event("perf-lite"));
}
