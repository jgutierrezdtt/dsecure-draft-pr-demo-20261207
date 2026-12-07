export function recordOperationalEvent(write) {
  write({ type: "catalog.refresh", status: "ok" });
}
