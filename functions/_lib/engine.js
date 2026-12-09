// Server-side access to the exact same engine the browser uses, so numbers never differ.
import './shim.js';
import '../../public/foods.js';
import '../../public/engine.js';
export const LB = globalThis.LB;
export const PLANS = {
  starter: { name: 'Starter', price: 199, days: 1, review: false },
  personal: { name: 'Personal', price: 399, days: 7, review: false },
  plus: { name: 'Plus', price: 699, days: 14, review: true },
};
