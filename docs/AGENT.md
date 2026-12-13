# The plan-writing agent

## Who does what
| Step | Done by | Why |
|---|---|---|
| Calories, protein, foods, amounts, allergy filtering | **Code** (`next-app/src/engine`) | Exact, tested, same every time |
| Meal names and 3 tips | **AI** (`src/lib/ai.ts`) | Wording only. It never changes foods or numbers |
| Safety check before an automatic send | **Code** (`src/lib/agent/guard.ts`) | Holds even if the AI misbehaves |
| Review of a medical-condition plan | **Doctor** (`/review`) | Admin is emailed and can follow it |

## Who gets what
- **Nothing flagged** (no health condition, no allergy, no risk flag): plan is built, named by the AI, checked by `guard.ts`, then emailed and shown in the account within minutes. No human in the loop.
- **Any health condition, any allergy, or a risk flag (age over 60, BMI under 18.5 or over 35, weight loss at a low BMI)**: goes to the doctor queue. Doctor edits and approves. Admin gets an email and can see it and reject it, but cannot send it.
- **Automatic plan fails a safety check** (a food the person is allergic to, a health claim in a name or tip, calories 15% off target or under the floor, not 7 days, tips not 3): held in the admin queue, admin emailed with the reasons.
- Eating-disorder history and under-18s are refused outright (unchanged).

## "Fine-tuning"
There is no model fine-tuning. It is not needed because the AI only writes names, and it would add cost and risk. The agent is tuned in three places instead:
1. **Skills** (`src/lib/agent/skills.ts`): separate instruction blocks (naming, tips, safety, output) joined into the system prompt. Edit one block to change behaviour.
2. **Guardrails** (`src/lib/agent/guard.ts`): code rules checked on every automatic plan.
3. **Evals**: `npm run agent:eval` (in `next-app`) runs 8 made-up profiles through the real AI and the guardrails. Run it after any change to a skill or after switching model (for example to GPT-6 Luna). Tests in `tests/agent.guard.test.ts` cover the guardrails without the AI.

## Settings
- `DIETITIAN_EMAIL` = the admin address (gets held plans and doctor FYI emails).
- `DOCTOR_EMAIL` = the doctor address (gets medical plans). New. Set it in Cloudflare secrets and `.dev.vars`.
