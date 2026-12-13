// Golden test: the TypeScript engine must give exactly the same results as the old browser engine (../public/engine.js).
import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { LB } from '../src/engine/engine';
import { FOODS } from '../src/engine/foods';

const require = createRequire(import.meta.url);
const g = globalThis as unknown as { window?: unknown; FOODS?: unknown };
g.window = globalThis; g.FOODS = FOODS;           // the old engine reads window.FOODS
const OLD = require('../../public/engine.js');

const sexes = ['male', 'female'], goals = ['loss', 'maintain', 'gain', 'muscle'], acts = ['sedentary', 'light', 'moderate', 'very'], diets = ['veg', 'nonveg', 'vegan'];
const allergySets: string[][] = [[], ['Milk'], ['Gluten', 'Nuts'], ['Egg', 'Soy'], ['Fish and shellfish', 'Sesame']];
const healthSets: string[][] = [[], ['Diabetes'], ['Thyroid condition', 'PCOS or PCOD'], ['Eating disorder history']];
const budgets = [0, 150, 250, 400];
const profiles = [] as Record<string, unknown>[];
let n = 0;
for (const sex of sexes) for (const goal of goals) for (const diet of diets) for (const activity of acts) {
  n++;
  profiles.push({ age: 18 + (n * 7) % 55, sex, height: 150 + (n * 5) % 40, weight: 45 + (n * 11) % 60, goal, activity, diet, budget: budgets[n % 4], allergies: allergySets[n % 5], health: healthSets[n % 4], picks: n % 3 === 0 ? [1, 3, 20, 32] : [] });
}
profiles.push({ age: 17, sex: 'male', height: 170, weight: 60, goal: 'loss', activity: 'light', diet: 'veg' });
profiles.push({ age: 70, sex: 'female', height: 150, weight: 38, goal: 'loss', activity: 'sedentary', diet: 'veg', budget: 0 });
profiles.push({ age: 30, sex: 'male', height: 160, weight: 120, goal: 'loss', activity: 'sedentary', diet: 'nonveg' });

describe('engine matches the old engine', () => {
  it('has the same exported functions', () => { expect(Object.keys(LB).sort()).toEqual(Object.keys(OLD).sort()); });
  it(`has ${profiles.length} profiles to compare`, () => { expect(profiles.length).toBeGreaterThan(90); });
  profiles.forEach((p, i) => {
    it(`profile ${i}: targets, assess, allowed and a 7-day build are identical`, () => {
      const pp = p as never;
      expect(LB.targets(pp)).toEqual(OLD.targets(p));
      // Deliberate change from the old site: an allergy alone no longer sends a plan to a doctor (the foods are already filtered out).
      const oa = OLD.assess(p); if (!oa.blocked && oa.reasons.length && oa.reasons.every((x: string) => x.startsWith('Allergy: '))) oa.tier = 'auto';
      expect(LB.assess(pp)).toEqual(oa);
      expect(LB.allowed(pp).map(f => f.id)).toEqual(OLD.allowed(p).map((f: { id: number }) => f.id));
      if (!OLD.assess(p).blocked) expect(JSON.stringify(LB.build(pp, 7))).toBe(JSON.stringify(OLD.build(p, 7)));
    });
  });
  it('swapItem behaves the same', () => {
    const p = profiles[5] as never; const a = LB.build(p, 1), b = OLD.build(profiles[5], 1);
    for (let k = 0; k < 4; k++) { expect(LB.swapItem(a.days[0], 1, 0, p, 1)).toBe(OLD.swapItem(b.days[0], 1, 0, profiles[5], 1)); }
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });
});
