import test from "node:test";
import assert from "node:assert/strict";
import { adherence } from "../src/domain/meals.ts";
test("meals rules", () =>
  assert.equal(adherence([{ diet: true }, { diet: false }]), 50));
