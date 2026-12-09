import { test } from "node:test";
import assert from "node:assert/strict";
import { bmiInfo, targetsFor } from "../public/js/calc.js";

const me = { heightCm: 175.3, weightKg: 74, age: 27, sex: "male", activity: "light", diet: "veg" };

test("BMI for 175.3 cm and 74 kg is 24.1", () => {
  assert.equal(bmiInfo(175.3, 74).bmi, 24.1);
});

test("protein target is 1.6 g per kg (120 g for 74 kg)", () => {
  assert.equal(targetsFor(me, "recomp").protein, 120);
});

test("fat loss eats less than muscle gain", () => {
  assert.ok(targetsFor(me, "loss").cal < targetsFor(me, "gain").cal);
});