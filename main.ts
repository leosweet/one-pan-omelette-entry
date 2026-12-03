// One Pan, One Perfect Omelette — writes the complete recipe to /output/entry.txt
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. This program emits one plain-text recipe:
// exact amounts, step-by-step cooking with times and heat, two variations
// and three tips for a fluffy, golden omelette that never turns rubbery.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `One Pan, One Perfect Omelette (serves 1)

Ingredients: 3 eggs, 2 tbsp milk, 1 tbsp butter, 1/4 tsp salt, 1 pinch pepper, 30 g Cheddar, 1 tbsp chives, 1 tbsp diced ham.

1. Whisk eggs, milk, salt and pepper 30 seconds until smooth.
2. Melt the butter in a 20 cm pan over medium heat for 1 minute, until foaming.
3. Add the eggs. After 20 seconds, stir the curds every 10 seconds for 1 minute, tilting the pan to fill gaps.
4. At 90 seconds, when the top is just set but glossy, add cheese, ham and chives to one half. Cook 30 seconds.
5. Fold, slide onto a plate, rest 30 seconds.

Variations: 1. Mushroom-thyme: saute 50 g mushrooms in the butter 3 minutes first; use goat cheese. 2. Salmon-dill: fold in 30 g smoked salmon and 1 tsp dill at step 4; skip the ham.

Tips: 1. Medium heat only: high heat browns eggs and turns them rubbery. 2. Take it off the heat while the top is still wet; residual heat finishes it glossy. 3. Salt just before cooking so the eggs stay fluffy and golden.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${[...RECIPE].length} chars)`);
