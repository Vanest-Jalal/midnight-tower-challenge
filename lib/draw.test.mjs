import test from "node:test";
import assert from "node:assert/strict";
import { drawTeams, roles, shuffle } from "./draw.mjs";
const names = Array.from({ length: 12 }, (_, i) => "Person " + (i + 1));

test("three teams of four, all names once, all roles once per team", () => {
  for (let i = 0; i < 100; i++) {
    const teams = drawTeams(names);
    assert.equal(teams.length, 3);
    assert.deepEqual(teams.flat().map(x => x.name).sort(), [...names].sort());
    for (const team of teams) {
      assert.equal(team.length, 4);
      assert.deepEqual(team.map(x => x.title).sort(), roles.map(x => x.title).sort());
    }
  }
});
test("shuffle never mutates input", () => {
  const original = [...names];
  shuffle(names);
  assert.deepEqual(names, original);
});
test("incomplete inputs are rejected", () => {
  assert.throws(() => drawTeams(names.slice(1)));
  assert.throws(() => drawTeams([...names.slice(0,11), " "]));
});
