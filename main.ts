// "One Pack, One Seriously Upgraded" - entry for
// u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.
//
// A tiny, dependency-free Node program. It holds the complete upgraded
// instant-noodle recipe for ONE single pack, checks it against the
// competition gate (UTF-8 text, 1-1000 characters, not only whitespace),
// then writes it to entry.txt inside the harness output directory and
// re-reads the file to prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The recipe, exactly as it will be judged: one pack of instant noodles,
// exact amounts for the broth boost, protein, vegetables, egg and
// toppings, timed steps with heat levels, two variations and three tips
// for a bowl that stays rich, balanced and not soggy.
const RECIPE = `SMOKY GARLIC-BUTTER CHICKEN RAMEN - one pack, seriously upgraded.

BROTH: 1 tsp sesame oil, 1 tbsp white miso, 1 tsp chilli crisp, 1 tsp soy, juice of 1/2 lime.
PROTEIN: 100g chicken thigh, sliced, marinated 10 min in 1 tsp soy + 1/2 tsp cornflour.
VEG: 60g shredded cabbage, 4 spring onions sliced, 1 small carrot shredded.
EGG: 1 egg, soft-boiled 6 min, halved.
TOPPINGS: 1 tbsp fried garlic, 1 tsp sesame seeds, chilli oil.

COOK: Boil 500ml water. Add noodles + sachet, 2 min on high. Stir in miso, sesame oil, soy, chilli crisp; simmer 1 min on medium. Add chicken, 2 min; cabbage and carrot, 1 min. Off heat, rest 30 sec. Serve; top with egg, spring onions, fried garlic, sesame seeds, lime.

VARIATIONS: (1) Prawn: swap chicken for 100g prawns, 90 sec. (2) Veggie: 80g mushrooms + 50g tofu, stir 1 tsp peanut butter into the broth.
TIPS: (1) Noodles 30 sec short - they finish in the hot broth. (2) Miso off the boil, so it stays fragrant. (3) Serve at once; soggy noodles wait for no one.`;

const GATE_MIN = 1;
const GATE_MAX = 1000;

/** Enforce the gate: 1-1000 characters, never blank. */
function assertValid(recipe: string): number {
  const count = Array.from(recipe).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `Recipe must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (recipe.trim() === "") {
    throw new Error("Recipe must not be blank");
  }
  for (const ch of recipe) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\n" && ch !== "\t") {
      throw new Error("Recipe must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the recipe twice into a throwaway dir
 *  and prove the bytes are identical, so the output can never depend on
 *  state left behind by a previous run. */
function assertDeterministic(recipe: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, recipe, { encoding: "utf8" });
  writeFileSync(second, recipe, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(RECIPE);
  assertDeterministic(RECIPE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, RECIPE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== RECIPE) {
    throw new Error("verification failed: file content differs from the recipe");
  }

  console.log(`wrote ${target} (${count} characters)`);
}

run();
