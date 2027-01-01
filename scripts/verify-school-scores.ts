import assert from "node:assert/strict";
import { balance, decimal, scoreScale } from "../src/lib/schoolScores";

assert.equal(decimal("3,75"), 3.75);
for (const value of ["", "-2", "NaN", "3.777", "1e2"]) assert.ok(Number.isNaN(decimal(value)));
assert.equal(scoreScale(50.5, 60, 1, 0.5), null);
assert.equal(scoreScale(0, 60, 1, 0.5), null);
assert.equal(scoreScale(10, 100, 1, 0.5), null);
for (const max of [1, 12, 48, 50, 1000])
  for (const step of [1, 0.5, 0.25])
    for (const rounding of [1, 0.5, 0.25, 0.1]) {
      const bands = scoreScale(max, 60, step, rounding)!;
      let previous = max + step;
      for (const band of bands) {
        assert.equal(band.max, previous - step);
        for (let i = band.min; i <= band.max; i += step) {
          const expected = Math.round((1 + (5 * i) / max) / rounding + 1e-9) * rounding;
          assert.ok(Math.abs(expected - band.grade) < 1e-8);
        }
        previous = band.min;
      }
      assert.equal(previous, 0);
    }
assert.equal(scoreScale(50, 50, 1, 0.5)!.find((b) => b.min <= 25 && b.max >= 25)?.grade, 4);
assert.equal(balance([3.5, 5, 4.5, NaN], true).total, 0.5);
assert.equal(balance([3.5, 5, 4.5], false).total, 1);
assert.equal(balance([3.9, 4.2], true).total, 0);
assert.equal(balance([1, 6], true).total, -4);
console.log("Score scale and balance tests passed");
