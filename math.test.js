import { test } from "node:test"
import assert from "node:assert/strict"
import { twice } from "./math.js"

test("double positive and negative integers", () => {
  assert.equal(twice(6), 12)
  assert.equal(twice(-2), -4)
})
