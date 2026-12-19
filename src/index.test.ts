import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("snappy-string-case: chunk splits arrays by 2", () => {
  const arr = ["prism", "charlie", "alpha", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("snappy-string-case: compact filters falsy values", () => {
  const input = [0, "prism", false, "charlie", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["prism", "charlie"]);
});

test("snappy-string-case: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["prism", "prism", "alpha"]), ["prism", "alpha"]);
  const res = ok("8870c9");
  assert.strictEqual(res.ok, true);
});
