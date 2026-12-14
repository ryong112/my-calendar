import assert from "node:assert/strict";
import { test } from "node:test";
import { formatInputTime, isCompleteTime, parseDirectTime } from "../src/directTime.js";

test("direct input displays a single Korean time and keeps a 24-hour storage value", () => {
  for (const [input, stored, label] of [
    ["1630", "16:30", "오후 4시 30분"],
    ["1540", "15:40", "오후 3시 40분"],
    ["930", "09:30", "오전 9시 30분"],
    ["0000", "00:00", "오전 12시 00분"],
    ["1200", "12:00", "오후 12시 00분"],
    ["2359", "23:59", "오후 11시 59분"],
    ["9:05", "09:05", "오전 9시 05분"],
  ]) {
    assert.equal(isCompleteTime(input), true);
    assert.equal(parseDirectTime(input), stored);
    assert.equal(formatInputTime(stored), label);
  }
});

test("short hour entries and ambiguous prefixes can finish on Enter or blur", () => {
  for (const [input, stored] of [["9", "09:00"], ["23", "23:00"], ["123", "01:23"], ["9:5", "09:05"]]) {
    assert.equal(isCompleteTime(input), false);
    assert.equal(parseDirectTime(input), stored);
  }
  assert.equal(parseDirectTime("1230"), "12:30");
});

test("cleared values stay optional while malformed or out-of-range values cannot be saved", () => {
  assert.equal(parseDirectTime(""), "");
  assert.equal(parseDirectTime("  "), "");
  assert.equal(formatInputTime(""), "");
  for (const input of ["24", "2400", "2460", "2360", "93000", "09:", "13:60", "9.5", "x123"]) {
    assert.equal(parseDirectTime(input), null, input);
  }
});

test("all minutes round-trip without prematurely formatting a four-digit entry", () => {
  for (let n = 0; n < 1440; n++) {
    const hour = String(Math.floor(n / 60)).padStart(2, "0");
    const minutes = String(n % 60).padStart(2, "0");
    const stored = hour + ":" + minutes;
    assert.equal(parseDirectTime(stored), stored);
    assert.equal(parseDirectTime(hour + minutes), stored);
    assert.equal(parseDirectTime(String(Number(hour)) + minutes), stored);
    assert.equal(isCompleteTime(hour + minutes[0]), false);
    assert.equal(isCompleteTime(hour + minutes), true);
  }
});
