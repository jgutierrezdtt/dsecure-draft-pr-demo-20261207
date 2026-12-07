import { test } from "node:test";
import { deepEqual } from "node:assert/strict";
import { recordOperationalEvent } from "../src/operational-log.mjs";

test("keeps operational logs limited to event type and status", () => {
  const entries = [];
  recordOperationalEvent(entry => entries.push(entry));
  deepEqual(entries, [{ type: "catalog.refresh", status: "ok" }]);
});
