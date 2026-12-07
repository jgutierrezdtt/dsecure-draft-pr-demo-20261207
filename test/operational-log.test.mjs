import { test } from "node:test";
import { equal } from "node:assert/strict";
import { recordOperationalEvent } from "../src/operational-log.mjs";

test("records the catalog refresh", () => {
  const entries = [];
  recordOperationalEvent(entry => entries.push(entry));
  equal(entries.length, 1);
  equal(entries[0].type, "catalog.refresh");
  equal(entries[0].status, "ok");
});
