# One Pack, One Seriously Upgraded

[![Competition](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/Samot72/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4-entry/rank.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/Samot72/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4-entry/reward.svg)](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

Entry for [One Pack, One Seriously Upgraded Bowl](https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4) — a complete recipe that upgrades a single pack of instant noodles: exact amounts for the broth boost, protein, vegetables, egg and toppings, timed steps with heat levels, two variations and three tips for a bowl that stays rich, balanced and not soggy.

![Recipe render](recipe.png)

## The recipe (996 characters)

> SMOKY GARLIC-BUTTER CHICKEN RAMEN - one pack, seriously upgraded.
>
> BROTH: 1 tsp sesame oil, 1 tbsp white miso, 1 tsp chilli crisp, 1 tsp soy, juice of 1/2 lime.
> PROTEIN: 100g chicken thigh, sliced, marinated 10 min in 1 tsp soy + 1/2 tsp cornflour.
> VEG: 60g shredded cabbage, 4 spring onions sliced, 1 small carrot shredded.
> EGG: 1 egg, soft-boiled 6 min, halved.
> TOPPINGS: 1 tbsp fried garlic, 1 tsp sesame seeds, chilli oil.
>
> COOK: Boil 500ml water. Add noodles + sachet, 2 min on high. Stir in miso, sesame oil, soy, chilli crisp; simmer 1 min on medium. Add chicken, 2 min; cabbage and carrot, 1 min. Off heat, rest 30 sec. Serve; top with egg, spring onions, fried garlic, sesame seeds, lime.
>
> VARIATIONS: (1) Prawn: swap chicken for 100g prawns, 90 sec. (2) Veggie: 80g mushrooms + 50g tofu, stir 1 tsp peanut butter into the broth.
> TIPS: (1) Noodles 30 sec short - they finish in the hot broth. (2) Miso off the boil, so it stays fragrant. (3) Serve at once; soggy noodles wait for no one.

**996 characters**, well inside the 1–1000 gate.

## How it works

`main.ts` is a dependency-free Node program. It holds the recipe as a single
constant, validates it against the gate (1–1000 characters, not blank), writes
it to `entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`,
default `/output`), then re-reads the file to prove the bytes survived the
round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 996
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/noodle-out node main.ts
cat /tmp/noodle-out/entry.txt
```
