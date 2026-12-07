export function recordOperationalEvent(write) {
  const event = { type: "catalog.refresh", status: "ok" };
  write({ ...event, sampleContact: "contacto@example.test" });
}
