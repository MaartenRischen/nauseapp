// =============================================================================
// COMPREHENSIVE FOOD & RECIPE GUIDE FOR PREGNANCY NAUSEA
// Target: ~13 weeks pregnant, first trimester nausea
// =============================================================================

// -----------------------------------------------------------------------------
// SECTION 1: SAFE FOODS THAT COMBAT NAUSEA
// -----------------------------------------------------------------------------

export interface NauseaFood {
  name: string;
  category:
    | "bland"
    | "cold"
    | "sour_tart"
    | "protein"
    | "complex_carb"
    | "vitamin_b6"
    | "ginger";
  whyItHelps: string;
  servingSuggestion: string;
}

export const SAFE_FOODS_THAT_COMBAT_NAUSEA: NauseaFood[] = [
  // --- BLAND FOODS (BRAT diet and beyond) ---
  {
    name: "White Rice",
    category: "bland",
    whyItHelps:
      "Part of the classic BRAT diet. Easy to digest, low in fiber, and gentle on an irritated stomach. Absorbs stomach acid and adds bulk without triggering nausea.",
    servingSuggestion:
      "Plain steamed rice, served at room temperature. Add a tiny pinch of salt if needed.",
  },
  {
    name: "Plain Toast or Dry Bread",
    category: "bland",
    whyItHelps:
      "Absorbs excess stomach acid and provides quick-release carbohydrates that stabilize blood sugar. The dry texture helps settle the stomach without adding oils or fats that slow digestion.",
    servingSuggestion:
      "Keep by your bedside. Eat 1-2 slices first thing in the morning before getting out of bed.",
  },
  {
    name: "Saltine Crackers",
    category: "bland",
    whyItHelps:
      "The salt replaces electrolytes, while the starch absorbs stomach acid. Their dry, neutral flavor is unlikely to trigger nausea. Easy to nibble throughout the day.",
    servingSuggestion:
      "Keep packets everywhere: bedside, handbag, car, desk. Eat 2-3 before standing up in the morning.",
  },
  {
    name: "Bananas",
    category: "bland",
    whyItHelps:
      "Part of the BRAT diet. Rich in potassium (replaces electrolytes lost from vomiting), vitamin B6 (clinically proven to reduce pregnancy nausea), and natural sugars for gentle energy. Easy to digest.",
    servingSuggestion:
      "Eat at room temperature or freeze for a cold treat. Half a banana at a time if a whole one feels like too much.",
  },
  {
    name: "Applesauce",
    category: "bland",
    whyItHelps:
      "Part of the BRAT diet. The pectin in apples soothes the digestive tract. Pre-mashed texture requires minimal digestive effort. Natural sweetness without being overwhelming.",
    servingSuggestion:
      "Unsweetened, chilled from the fridge. Eat in small spoonfuls.",
  },
  {
    name: "Plain Pasta",
    category: "bland",
    whyItHelps:
      "Starchy, neutral-flavored carbohydrate that sits well in the stomach. Provides sustained energy without strong smells or flavors.",
    servingSuggestion:
      "Cook in advance, eat cold or at room temperature with a tiny drizzle of olive oil and pinch of salt.",
  },
  {
    name: "Oatmeal",
    category: "bland",
    whyItHelps:
      "Slow-release carbohydrates keep blood sugar stable, preventing the dips that worsen nausea. Contains B vitamins and is gentle on the stomach.",
    servingSuggestion:
      "Made with water, served lukewarm (not hot, to reduce smell). Add a sliced banana for extra B6.",
  },
  {
    name: "Chicken Broth / Bone Broth",
    category: "bland",
    whyItHelps:
      "Replaces electrolytes (sodium, potassium) lost through vomiting. Easily absorbed, provides protein in a gentle liquid form, and helps with hydration.",
    servingSuggestion:
      "Sip warm (not hot) from a mug. Can be frozen into ice cubes to suck on.",
  },
  {
    name: "Plain Baked Potato",
    category: "bland",
    whyItHelps:
      "High in vitamin B6 (proven to reduce pregnancy nausea), potassium, and complex carbs. Bland flavor and soft texture make it easy to tolerate.",
    servingSuggestion:
      "Baked and cooled to room temperature. Eat plain or with a small amount of butter or salt.",
  },
  {
    name: "Pretzels",
    category: "bland",
    whyItHelps:
      "Salty and starchy, helping to replace sodium and settle the stomach. The crunch can be more appealing than soft textures when nauseous.",
    servingSuggestion:
      "Small handful between meals. Keep in your bag for on-the-go snacking.",
  },

  // --- COLD FOODS (often better tolerated) ---
  {
    name: "Watermelon",
    category: "cold",
    whyItHelps:
      "92% water content helps with hydration. Cold temperature is soothing. Mild, sweet flavor is well-tolerated. Contains vitamin B6 and natural electrolytes. Almost no smell.",
    servingSuggestion:
      "Cut into cubes and refrigerate. Eat chilled. Can also freeze into cubes or blend into slushie.",
  },
  {
    name: "Chilled Grapes",
    category: "cold",
    whyItHelps:
      "Cold, hydrating, and naturally sweet. Small size means you can eat just one or two at a time. Frozen grapes are especially soothing and act like healthy candy.",
    servingSuggestion:
      "Wash, freeze in a single layer on a tray, then store in a bag. Pop 2-3 at a time.",
  },
  {
    name: "Cold Greek Yogurt",
    category: "cold",
    whyItHelps:
      "High in protein (helps reduce nausea long-term), calcium, and probiotics. Cold temperature reduces smell. The probiotics support gut health, which can ease digestive discomfort.",
    servingSuggestion:
      "Plain or lightly flavored, straight from the fridge. Add honey or frozen berries.",
  },
  {
    name: "Cucumber Slices",
    category: "cold",
    whyItHelps:
      "96% water for hydration. Virtually no smell. Cool, crisp texture is refreshing. Very low effort to prepare.",
    servingSuggestion:
      "Sliced and chilled. Can dip in hummus if protein is tolerated.",
  },
  {
    name: "Cold Smoothies",
    category: "cold",
    whyItHelps:
      "Cold temperature reduces nausea triggers. Can pack in nutrients (protein, fruit, vitamins) in an easy-to-consume liquid form. Sipping slowly is easier than eating a meal.",
    servingSuggestion:
      "Pre-make and store in the fridge. Sip slowly through a straw over 30+ minutes.",
  },
  {
    name: "Cottage Cheese",
    category: "cold",
    whyItHelps:
      "High in protein and calcium. Cold, mild-flavored, and requires zero cooking. Protein slows gastric emptying and stabilizes blood sugar.",
    servingSuggestion:
      "Straight from the fridge. Top with chilled fruit or a drizzle of honey.",
  },

  // --- SOUR / TART FOODS ---
  {
    name: "Lemon (slices, juice, or sniffing)",
    category: "sour_tart",
    whyItHelps:
      "Citric acid aids digestion and soothes the stomach. Research shows that even sniffing lemon scent reduces nausea in pregnant women. Stimulates saliva production, which neutralizes stomach acid.",
    servingSuggestion:
      "Squeeze into water, suck on a slice, or simply cut one open and inhale the scent when a wave of nausea hits.",
  },
  {
    name: "Pickles",
    category: "sour_tart",
    whyItHelps:
      "The vinegar (acetic acid) in brine stimulates digestion. Salt replaces electrolytes. The sour-salty combination is a classic nausea fighter. Crunchy texture can also be appealing.",
    servingSuggestion:
      "Dill pickles straight from the jar. Sip pickle juice for electrolytes.",
  },
  {
    name: "Green Apple Slices",
    category: "sour_tart",
    whyItHelps:
      "Tart flavor stimulates saliva and aids digestion. Pectin soothes the stomach lining. Low glycemic index provides steady energy. Refreshing crunch without strong smells.",
    servingSuggestion:
      "Sliced and chilled. Pair with a thin spread of peanut butter for added protein.",
  },
  {
    name: "Sour Candies / Lemon Drops",
    category: "sour_tart",
    whyItHelps:
      "Citric acid and the sour taste stimulate saliva production, helping ease nausea and improve digestion. The strong sour flavor can override the nausea sensation. Many contain B vitamins.",
    servingSuggestion:
      "Keep in your pocket or bag. Suck on one when a nausea wave hits. Look for ones with real lemon or ginger.",
  },
  {
    name: "Lime Wedges in Sparkling Water",
    category: "sour_tart",
    whyItHelps:
      "Combines the nausea-fighting power of citric acid with the stomach-settling effect of carbonation. Cold and refreshing. The fizz can help release trapped gas that worsens nausea.",
    servingSuggestion:
      "Squeeze 1-2 lime wedges into cold sparkling water. Sip slowly.",
  },

  // --- PROTEIN-RICH SNACKS ---
  {
    name: "Hard-Boiled Eggs",
    category: "protein",
    whyItHelps:
      "Research shows protein meals specifically reduce nausea and abnormal stomach rhythms in first trimester pregnancy. Eggs are complete protein, rich in choline (essential for baby's brain development), and can be eaten cold.",
    servingSuggestion:
      "Boil a batch, refrigerate. Eat cold with a pinch of salt. Prepare when you're feeling less nauseous to avoid cooking smells.",
  },
  {
    name: "Nut Butter (Peanut, Almond, Cashew)",
    category: "protein",
    whyItHelps:
      "Protein and healthy fats keep blood sugar stable for hours, preventing the dips that trigger nausea. Calorie-dense, so even a tablespoon provides meaningful nutrition when eating feels impossible.",
    servingSuggestion:
      "Spread on crackers, toast, or apple slices. Eat straight from the jar by the spoonful if that is all you can manage.",
  },
  {
    name: "Cheese (Hard Varieties: Cheddar, Swiss, Gouda)",
    category: "protein",
    whyItHelps:
      "Hard cheeses are safe during pregnancy (unlike soft cheeses) and provide protein, calcium, and fat. Protein increases the hormone gastrin, which aids digestion and calms nausea.",
    servingSuggestion:
      "Sliced or cubed, eaten cold. Pair with crackers for a carb-protein combo.",
  },
  {
    name: "Nuts and Seeds (Almonds, Walnuts, Sunflower Seeds)",
    category: "protein",
    whyItHelps:
      "Portable protein and healthy fats. Slow to digest, keeping you full longer and preventing empty-stomach nausea. Rich in magnesium, which can help with nausea and muscle cramps.",
    servingSuggestion:
      "Small handful (10-15 nuts). Keep pre-portioned bags in your bag, car, and on your nightstand.",
  },
  {
    name: "Cold Chicken Breast",
    category: "protein",
    whyItHelps:
      "Lean protein that is easy to digest. High in vitamin B6 (proven to reduce pregnancy nausea). Cold preparation eliminates cooking smells, which are a major nausea trigger.",
    servingSuggestion:
      "Cook a batch when feeling okay, slice and refrigerate. Eat cold in wraps or on its own.",
  },
  {
    name: "Edamame",
    category: "protein",
    whyItHelps:
      "Plant-based complete protein with folate (critical in first trimester for neural tube development). Can be eaten cold, mild flavor, and fun to eat - the process of popping beans from pods can be a helpful distraction.",
    servingSuggestion:
      "Buy pre-shelled frozen bags. Thaw in fridge and eat cold with a light sprinkle of sea salt.",
  },

  // --- COMPLEX CARBS ---
  {
    name: "Sweet Potato",
    category: "complex_carb",
    whyItHelps:
      "Rich in vitamin B6, vitamin A (as beta-carotene, important for baby's development), and complex carbs for sustained energy. Naturally sweet flavor is often well-tolerated. High in fiber to prevent constipation.",
    servingSuggestion:
      "Bake in advance, cool, and eat at room temperature or cold. Mash with a tiny bit of butter.",
  },
  {
    name: "Whole Grain Cereal (Cheerios, Bran Flakes)",
    category: "complex_carb",
    whyItHelps:
      "Fortified with B vitamins including B6. Quick, no-cook breakfast. Dry cereal can be nibbled like crackers. Complex carbs provide steady energy without blood sugar spikes.",
    servingSuggestion:
      "Eat dry by the handful as a snack, or with cold milk. Keep a box by the bed.",
  },
  {
    name: "Hummus with Pita",
    category: "complex_carb",
    whyItHelps:
      "Chickpeas are one of the highest food sources of vitamin B6. Combined with pita, you get protein + complex carbs, stabilizing blood sugar. Mild flavor, can be eaten cold.",
    servingSuggestion:
      "Store-bought hummus with plain pita triangles. Eat chilled.",
  },

  // --- GINGER FOODS ---
  {
    name: "Fresh Ginger Root (in tea or food)",
    category: "ginger",
    whyItHelps:
      "Contains gingerols and shogaols, bioactive compounds clinically proven to reduce nausea by relaxing gastrointestinal muscles and accelerating gastric emptying. Considered the most effective natural anti-nausea remedy.",
    servingSuggestion:
      "Steep thin slices in hot water for 5-10 minutes for tea. Grate into smoothies. Chew on a small piece of crystallized ginger.",
  },
  {
    name: "Ginger Biscuits / Ginger Snaps",
    category: "ginger",
    whyItHelps:
      "Combines the proven anti-nausea power of ginger with easy-to-digest carbohydrates. Portable, shelf-stable, and the spicy-sweet flavor can override nausea sensations.",
    servingSuggestion:
      "Keep a packet in your bag. Nibble 1-2 when nausea strikes. Check the label to ensure they contain real ginger (not just ginger flavoring).",
  },
  {
    name: "Crystallized / Candied Ginger",
    category: "ginger",
    whyItHelps:
      "Concentrated ginger in a chewy, sweet form. Portable and long-lasting in the mouth, providing sustained anti-nausea relief. The sugar coating makes it more palatable than raw ginger.",
    servingSuggestion:
      "Suck on or slowly chew a small piece (about the size of a coin) when nausea hits. Keep in a small container in your bag.",
  },
];

// -----------------------------------------------------------------------------
// SECTION 2: FOODS TO AVOID
// -----------------------------------------------------------------------------

export interface FoodToAvoid {
  name: string;
  category: "nausea_trigger" | "unsafe_pregnancy" | "worsens_fatigue";
  reason: string;
  safeAlternative: string;
}

export const FOODS_TO_AVOID: FoodToAvoid[] = [
  // --- NAUSEA TRIGGERS ---
  {
    name: "Spicy foods",
    category: "nausea_trigger",
    reason:
      "Capsaicin irritates the stomach lining and stimulates acid production, worsening nausea. Strong spice aromas can trigger vomiting.",
    safeAlternative:
      "Mild herbs like basil, oregano, or a tiny pinch of cumin for flavor without the heat.",
  },
  {
    name: "Fried and greasy foods",
    category: "nausea_trigger",
    reason:
      "High fat content slows gastric emptying, meaning food sits in the stomach longer and increases feelings of nausea. Strong cooking oil smells are a common trigger.",
    safeAlternative:
      "Baked or steamed versions of the same foods. Cold preparations when possible.",
  },
  {
    name: "Strong-smelling foods (garlic, onions, fish)",
    category: "nausea_trigger",
    reason:
      "Pregnancy heightens the sense of smell dramatically. Volatile aromatic compounds from hot, pungent foods are among the most reported nausea triggers.",
    safeAlternative:
      "Cold or room-temperature foods with mild flavors. Let someone else cook, or use a fan to redirect cooking smells.",
  },
  {
    name: "Very hot foods (temperature)",
    category: "nausea_trigger",
    reason:
      "Hot foods release more aromatic compounds (steam carries smell particles). The heat itself can also cause stomach discomfort.",
    safeAlternative:
      "Let food cool to room temperature or eat cold meals. Cold foods have significantly less smell.",
  },
  {
    name: "Coffee and caffeinated drinks",
    category: "nausea_trigger",
    reason:
      "Caffeine stimulates stomach acid production and can worsen nausea. The strong smell of coffee is a very common pregnancy nausea trigger. Limit to 200mg/day during pregnancy.",
    safeAlternative:
      "Ginger tea, peppermint tea, or cold water with lemon. If you need caffeine, try cold brew (less acidic, less aroma).",
  },
  {
    name: "Rich, creamy sauces and dressings",
    category: "nausea_trigger",
    reason:
      "High fat content slows digestion. The combination of strong flavors and heavy textures overwhelms a sensitive stomach.",
    safeAlternative:
      "Simple olive oil and lemon dressing. Plain foods with minimal sauces.",
  },
  {
    name: "Carbonated sugary drinks (regular soda)",
    category: "nausea_trigger",
    reason:
      "High sugar causes blood sugar spikes followed by crashes, worsening nausea. Artificial sweeteners can also trigger stomach upset.",
    safeAlternative:
      "Plain sparkling water with a squeeze of lemon or lime. Small sips of flat ginger ale.",
  },

  // --- UNSAFE DURING PREGNANCY (listeria and other risks) ---
  {
    name: "Soft cheeses (Brie, Camembert, feta, queso blanco, blue cheese)",
    category: "unsafe_pregnancy",
    reason:
      "High water content and low acidity allow Listeria bacteria to thrive. Listeria can cause miscarriage, stillbirth, preterm labor, and serious illness in newborns.",
    safeAlternative:
      "Hard cheeses (cheddar, Swiss, Gouda, Parmesan) are safe. Soft cheeses are okay ONLY if made from pasteurized milk - check the label.",
  },
  {
    name: "Deli meats and hot dogs (unheated)",
    category: "unsafe_pregnancy",
    reason:
      "Can harbor Listeria even when refrigerated. Pregnant women are 10 times more likely to get listeriosis than the general population.",
    safeAlternative:
      "Heat deli meats and hot dogs until steaming (165 degrees F / 74 degrees C) before eating. Cold cooked chicken you prepared yourself is safer.",
  },
  {
    name: "Raw or undercooked eggs",
    category: "unsafe_pregnancy",
    reason:
      "Risk of Salmonella infection, which can cause severe dehydration from vomiting and diarrhea, dangerous during pregnancy.",
    safeAlternative:
      "Fully cooked eggs (hard-boiled, scrambled until firm). Avoid homemade mayo, mousse, raw cookie dough, and some hollandaise sauces.",
  },
  {
    name: "Raw or undercooked fish and shellfish (sushi, oysters)",
    category: "unsafe_pregnancy",
    reason:
      "Risk of parasites, bacteria, and Listeria. Some fish also contain high levels of mercury which affects fetal brain development.",
    safeAlternative:
      "Fully cooked fish like salmon, tilapia, or cod. Canned light tuna (limit to 2-3 servings per week). Avoid high-mercury fish (swordfish, shark, king mackerel, tilefish).",
  },
  {
    name: "Unpasteurized milk and juice",
    category: "unsafe_pregnancy",
    reason:
      "Can contain Listeria, E. coli, Salmonella, and other harmful bacteria. Pasteurization kills these pathogens without reducing nutritional value.",
    safeAlternative:
      "Pasteurized milk, juice, and dairy products only. Check labels on artisanal or farmers market products.",
  },
  {
    name: "Refrigerated smoked seafood (lox, nova style salmon)",
    category: "unsafe_pregnancy",
    reason:
      "High risk of Listeria contamination. Cold smoking does not reach temperatures high enough to kill bacteria.",
    safeAlternative:
      "Canned smoked seafood is safe, or heat smoked seafood to 165 degrees F (74 degrees C).",
  },
  {
    name: "Refrigerated pate or meat spreads",
    category: "unsafe_pregnancy",
    reason:
      "Can contain Listeria. Refrigeration does not kill Listeria; the bacteria can actually grow at refrigerator temperatures.",
    safeAlternative:
      "Shelf-stable (canned) pate, or skip entirely in favor of hummus or nut butter.",
  },
  {
    name: "Raw sprouts (alfalfa, bean, clover)",
    category: "unsafe_pregnancy",
    reason:
      "The warm, humid conditions needed to grow sprouts are also ideal for Salmonella, E. coli, and Listeria growth.",
    safeAlternative:
      "Cooked sprouts are safe. Use lettuce, spinach, or other greens instead.",
  },
  {
    name: "High-mercury fish (shark, swordfish, king mackerel, tilefish, bigeye tuna)",
    category: "unsafe_pregnancy",
    reason:
      "Mercury accumulates in these large, long-lived fish. It can damage the developing nervous system of the fetus.",
    safeAlternative:
      "Low-mercury options: salmon, sardines, anchovies, herring, canned light tuna, shrimp, pollock, catfish.",
  },

  // --- FOODS THAT WORSEN FATIGUE ---
  {
    name: "Sugary snacks (candy, pastries, donuts)",
    category: "worsens_fatigue",
    reason:
      "Cause rapid blood sugar spike followed by a crash, leaving you more tired and more nauseous than before. Creates a vicious cycle of craving more sugar.",
    safeAlternative:
      "Pair natural sugars (fruit) with protein (nuts, yogurt) for sustained energy. Apple slices with peanut butter.",
  },
  {
    name: "White bread and refined carbs alone",
    category: "worsens_fatigue",
    reason:
      "Without protein or fat, refined carbs cause blood sugar fluctuations. While they help short-term nausea, eating only crackers and bread leads to energy crashes.",
    safeAlternative:
      "Always pair carbs with protein: crackers WITH cheese, toast WITH peanut butter, rice WITH chicken.",
  },
  {
    name: "Energy drinks",
    category: "worsens_fatigue",
    reason:
      "Often contain unsafe levels of caffeine plus unregulated herbal supplements (guarana, taurine) that are not proven safe during pregnancy.",
    safeAlternative:
      "Natural energy from balanced snacks. Small amount of green tea (lower caffeine). Cold water with lemon.",
  },
  {
    name: "Large, heavy meals",
    category: "worsens_fatigue",
    reason:
      "Divert blood flow to digestion, causing post-meal fatigue (food coma). Also more likely to trigger nausea. Overloading the stomach is counterproductive.",
    safeAlternative:
      "5-7 mini meals throughout the day instead of 3 large meals. Keep portions to roughly a fist-size.",
  },
];

// -----------------------------------------------------------------------------
// SECTION 3: MEAL TIMING STRATEGIES
// -----------------------------------------------------------------------------

export interface MealTimingStrategy {
  title: string;
  description: string;
  tips: string[];
}

export const MEAL_TIMING_STRATEGIES: MealTimingStrategy[] = [
  {
    title: "Grazing Over Meals",
    description:
      "Instead of 3 standard meals, aim for 5-7 small mini-meals spaced every 2-3 hours. An empty stomach produces acid with nothing to absorb it, which significantly worsens nausea. A too-full stomach is equally problematic. The goal is to keep your stomach gently occupied at all times.",
    tips: [
      "Set a gentle alarm every 2-2.5 hours as a reminder to eat something small.",
      "Each mini-meal should be roughly the size of your fist.",
      "Even if you do not feel hungry, try to eat a few bites. Hunger and nausea feel very similar in the first trimester.",
      "Aim for a protein + carb combination at each mini-meal for stable blood sugar (e.g., crackers + cheese, banana + peanut butter).",
      "Prepare snack stations: bedside, kitchen counter, handbag, car, work desk.",
    ],
  },
  {
    title: "Before-Bed Snack (Critical for Morning Nausea)",
    description:
      "Morning sickness is often worst upon waking because your stomach has been empty for 8+ hours. A before-bed snack slows the overnight blood sugar drop and ensures you don't wake with an empty, acid-filled stomach.",
    tips: [
      "Eat a protein-rich snack 15-30 minutes before sleeping: yogurt, cheese and crackers, handful of nuts, or peanut butter on toast.",
      "If you wake up during the night (bathroom trips), eat a couple of crackers from your bedside stash.",
      "Take your prenatal vitamin with your bedtime snack rather than in the morning, as it can contribute to morning nausea.",
      "Avoid sugary snacks before bed as they cause blood sugar to spike then crash, potentially worsening morning nausea.",
      "Good bedtime options: a small bowl of cereal with milk, banana with almond butter, cheese and whole grain crackers, a small cup of yogurt.",
    ],
  },
  {
    title: "First Thing in the Morning",
    description:
      "What you eat in the first 15 minutes after waking can set the tone for your entire day. The key is to eat BEFORE getting out of bed, before your stomach has a chance to churn on empty.",
    tips: [
      "Keep plain crackers, dry cereal (Cheerios), or dry toast on your nightstand.",
      "Eat 2-3 crackers or a handful of dry cereal while still lying down or propped up in bed.",
      "Wait 15-20 minutes after eating before slowly getting up. Rushing upright on an empty stomach is a major trigger.",
      "Follow up 30 minutes later with a more substantial mini-breakfast: toast with peanut butter, a banana, or yogurt.",
      "Avoid drinking water immediately upon waking on an empty stomach, as this can trigger nausea. Eat first, then sip.",
    ],
  },
  {
    title: "Separating Food and Fluids",
    description:
      "Drinking liquids with meals fills the stomach too quickly and can make nausea worse. Separating food and fluids helps your stomach process each more effectively.",
    tips: [
      "Drink fluids 30 minutes before or 30 minutes after eating, not during meals.",
      "Sip fluids slowly throughout the day rather than gulping large amounts at once.",
      "If you are vomiting frequently, focus on fluid intake between episodes to prevent dehydration.",
      "Cold or room-temperature fluids are usually better tolerated than hot drinks.",
      "Aim for at least 8 cups (2 liters) of fluid per day, but spread it out across the entire day.",
    ],
  },
  {
    title: "Eating Frequency and Timing",
    description:
      "The golden rule: never let your stomach get completely empty AND never let it get overly full. Both extremes trigger nausea.",
    tips: [
      "Eat something every 1.5-2.5 hours during waking hours.",
      "If you cannot stomach food, even a few sips of broth or a single cracker counts.",
      "Eat slowly. Rushing food increases air swallowing and stomach distension.",
      "Start with dry carbohydrates (crackers, toast, cereal), then add protein once your stomach settles, then try vegetables or fruit.",
      "The 'layering' approach: carbs first, protein 10-15 minutes later, fruits/veggies when tolerated. Build up gradually.",
      "Eat what sounds appealing RIGHT NOW. Cravings and aversions change by the hour in the first trimester. If cold pasta sounds good at 10am, eat it.",
    ],
  },
];

// -----------------------------------------------------------------------------
// SECTION 4: EASY RECIPES
// -----------------------------------------------------------------------------

export interface Recipe {
  name: string;
  category:
    | "smoothie"
    | "snack"
    | "quick_meal"
    | "cold_meal"
    | "ginger_recipe";
  prepTime: string;
  cookingRequired: boolean;
  ingredients: string[];
  steps: string[];
  whyItWorks: string;
  nutritionHighlights: string;
}

export const RECIPES: Recipe[] = [
  // --- SMOOTHIE RECIPES ---
  {
    name: "Banana Ginger Nausea Buster Smoothie",
    category: "smoothie",
    prepTime: "5 minutes",
    cookingRequired: false,
    ingredients: [
      "1 ripe banana (frozen works even better)",
      "1/2 inch fresh ginger root, peeled",
      "1 cup cold coconut water",
      "1 tablespoon honey",
      "1/2 cup ice cubes",
    ],
    steps: [
      "Add coconut water and peeled ginger to a blender.",
      "Add the banana, honey, and ice cubes.",
      "Blend until completely smooth (about 30-45 seconds).",
      "Pour into a glass and sip slowly through a straw.",
      "Tip: Make extra and pour into popsicle molds for frozen nausea relief later.",
    ],
    whyItWorks:
      "Combines two clinically proven nausea fighters: ginger (relaxes GI muscles) and banana (high in vitamin B6). Coconut water replaces electrolytes.",
    nutritionHighlights:
      "Vitamin B6, potassium, electrolytes, natural sugars for energy, ginger compounds (gingerols).",
  },
  {
    name: "Berry B6 Power Smoothie",
    category: "smoothie",
    prepTime: "5 minutes",
    cookingRequired: false,
    ingredients: [
      "1/2 cup frozen strawberries",
      "1/2 cup frozen blueberries",
      "1/2 banana",
      "1/2 cup plain Greek yogurt",
      "3/4 cup cold milk (dairy or oat)",
      "1 tablespoon oats (optional, for staying power)",
    ],
    steps: [
      "Add milk and yogurt to the blender first.",
      "Add frozen berries, banana, and oats.",
      "Blend until smooth.",
      "Pour into a glass and sip slowly.",
      "If too thick, add more milk 1 tablespoon at a time.",
    ],
    whyItWorks:
      "The frozen fruit keeps it icy cold (less smell). Greek yogurt adds protein to prevent blood sugar crashes. Berries provide antioxidants and the tart flavor can help settle nausea.",
    nutritionHighlights:
      "Protein (12g from yogurt), calcium, vitamin B6, antioxidants, folate, fiber.",
  },
  {
    name: "Green Calm Smoothie",
    category: "smoothie",
    prepTime: "5 minutes",
    cookingRequired: false,
    ingredients: [
      "1 cup baby spinach (mild flavor, you will not taste it)",
      "1 frozen banana",
      "1/2 cup frozen mango chunks",
      "1 tablespoon almond butter",
      "1 cup cold oat milk or coconut water",
      "Squeeze of fresh lemon juice",
    ],
    steps: [
      "Add liquid and spinach to the blender first, blend until spinach is broken down.",
      "Add frozen banana, mango, almond butter, and lemon juice.",
      "Blend until creamy and smooth.",
      "Pour and sip slowly. The lemon scent while preparing can also help ease nausea.",
    ],
    whyItWorks:
      "Spinach provides iron and folate without a strong taste. Frozen fruit keeps it cold. Almond butter adds protein and healthy fats. Lemon aids digestion.",
    nutritionHighlights:
      "Iron, folate, vitamin B6, vitamin C, healthy fats, protein, fiber.",
  },

  // --- SIMPLE SNACK IDEAS ---
  {
    name: "Apple Slices with Peanut Butter and Honey",
    category: "snack",
    prepTime: "3 minutes",
    cookingRequired: false,
    ingredients: [
      "1 green apple, sliced",
      "2 tablespoons peanut butter (or almond butter)",
      "1 teaspoon honey (optional)",
      "Pinch of cinnamon (optional)",
    ],
    steps: [
      "Slice the apple into thin wedges.",
      "Spread or dip each slice in peanut butter.",
      "Drizzle with a tiny bit of honey and sprinkle cinnamon if desired.",
    ],
    whyItWorks:
      "The tart apple stimulates saliva and aids digestion. Peanut butter provides protein to keep blood sugar stable. This carb-protein-fat combo keeps you full for 2-3 hours.",
    nutritionHighlights:
      "Protein, healthy fats, fiber, vitamin B6, pectin (stomach-soothing).",
  },
  {
    name: "Trail Mix Nausea Nibbles",
    category: "snack",
    prepTime: "5 minutes (make a big batch)",
    cookingRequired: false,
    ingredients: [
      "1 cup roasted almonds (unsalted or lightly salted)",
      "1/2 cup dried cranberries or raisins",
      "1/2 cup pretzels",
      "1/4 cup dark chocolate chips (optional, if tolerated)",
      "1/4 cup sunflower seeds",
      "1/4 cup crystallized ginger pieces",
    ],
    steps: [
      "Mix all ingredients in a large bowl.",
      "Divide into small snack bags or containers (roughly 1/4 cup portions).",
      "Store one by the bed, one in your bag, one at your desk.",
      "Nibble a few pieces whenever nausea creeps in.",
    ],
    whyItWorks:
      "Pre-portioned means zero effort when nausea strikes. The mix of protein, carbs, and fat provides sustained energy. Crystallized ginger is a secret weapon against nausea.",
    nutritionHighlights:
      "Protein, healthy fats, iron, magnesium, vitamin E, ginger compounds.",
  },
  {
    name: "Cheese and Cracker Mini Plates",
    category: "snack",
    prepTime: "2 minutes",
    cookingRequired: false,
    ingredients: [
      "4-6 whole grain crackers",
      "2-3 slices hard cheese (cheddar, Swiss, or Gouda)",
      "3-4 cucumber slices",
      "Optional: 2-3 pickle slices",
    ],
    steps: [
      "Arrange crackers on a plate.",
      "Top each with a slice of cheese.",
      "Add cucumber and pickle slices on the side.",
      "Eat at room temperature or chilled.",
    ],
    whyItWorks:
      "The combination of carbs (crackers) and protein (cheese) keeps blood sugar stable. Pickles provide electrolytes and sour flavor that fights nausea. Requires zero cooking.",
    nutritionHighlights:
      "Protein, calcium, sodium (electrolyte replacement), complex carbs.",
  },

  // --- QUICK MEALS (minimal cooking / no cooking smells) ---
  {
    name: "5-Minute Cold Chicken Wrap",
    category: "quick_meal",
    prepTime: "5 minutes",
    cookingRequired: false,
    ingredients: [
      "1 whole wheat tortilla",
      "3-4 slices pre-cooked cold chicken breast",
      "1 tablespoon hummus or mayo",
      "2-3 lettuce leaves",
      "3-4 cucumber slices",
      "Squeeze of lemon juice",
    ],
    steps: [
      "Lay the tortilla flat.",
      "Spread hummus or mayo down the center.",
      "Layer chicken, lettuce, and cucumber.",
      "Squeeze lemon juice over the top.",
      "Roll tightly and slice in half.",
      "Tip: Use pre-cooked rotisserie chicken from the store to avoid cooking smells at home.",
    ],
    whyItWorks:
      "No cooking required. High in protein (reduces nausea) and complex carbs. Cold preparation means virtually no smell. Lemon adds nausea-fighting citric acid.",
    nutritionHighlights:
      "Lean protein, vitamin B6, fiber, folate from lettuce, vitamin C from lemon.",
  },
  {
    name: "Cold Pasta Salad",
    category: "quick_meal",
    prepTime: "15 minutes (including pasta boiling time, can be made in advance)",
    cookingRequired: true,
    ingredients: [
      "1 cup cooked pasta (any shape), cooled",
      "1/4 cup diced cucumber",
      "1/4 cup halved cherry tomatoes (if tolerated)",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice",
      "Pinch of salt",
      "Optional: diced cheese cubes, cold chickpeas, or cold chicken",
    ],
    steps: [
      "Cook pasta according to package directions (do this when feeling okay, or ask someone else to help).",
      "Drain and rinse with cold water to cool quickly.",
      "Toss with cucumber, tomatoes, and any optional add-ins.",
      "Dress with olive oil, lemon juice, and salt.",
      "Refrigerate. Keeps for 3 days. Eat cold straight from the fridge.",
    ],
    whyItWorks:
      "Cook once, eat for days. Cold pasta is a mild, filling meal with virtually no smell. Adding protein (cheese, chicken, chickpeas) turns it into a balanced meal.",
    nutritionHighlights:
      "Complex carbs, healthy fats, vitamin C, protein (if add-ins included).",
  },
  {
    name: "Simple Rice Bowl (Assemble, Don't Cook)",
    category: "quick_meal",
    prepTime: "5 minutes (with pre-cooked rice)",
    cookingRequired: false,
    ingredients: [
      "1 cup pre-cooked white or brown rice (cook in batches and refrigerate)",
      "1/2 avocado, sliced",
      "Soy sauce or a squeeze of lemon",
      "Optional: edamame, cold egg, sliced cucumber, sesame seeds",
    ],
    steps: [
      "Scoop cold or room temperature rice into a bowl.",
      "Top with avocado slices and any optional toppings.",
      "Drizzle with soy sauce or lemon juice.",
      "Eat at room temperature. No reheating needed.",
    ],
    whyItWorks:
      "Rice is one of the most stomach-friendly foods. Avocado adds healthy fats and potassium. Assembly-only means no cooking smells whatsoever.",
    nutritionHighlights:
      "Complex carbs, healthy fats, potassium, folate (from avocado), protein (if adding egg or edamame).",
  },

  // --- COLD MEAL IDEAS ---
  {
    name: "Overnight Oats (Prep the Night Before)",
    category: "cold_meal",
    prepTime: "5 minutes the night before, 0 minutes in the morning",
    cookingRequired: false,
    ingredients: [
      "1/2 cup rolled oats",
      "1/2 cup milk (dairy, oat, or almond)",
      "1/4 cup plain Greek yogurt",
      "1 tablespoon honey or maple syrup",
      "1/2 banana, sliced (add in the morning)",
      "Handful of berries (add in the morning)",
    ],
    steps: [
      "The night before: combine oats, milk, yogurt, and honey in a jar or container. Stir well.",
      "Seal and refrigerate overnight (at least 4 hours).",
      "In the morning: top with sliced banana and berries.",
      "Eat cold, straight from the fridge. No cooking, no smells.",
      "Tip: Make 3-4 jars at once for the week ahead.",
    ],
    whyItWorks:
      "Zero morning effort when you feel at your worst. Cold oats are gentler on the stomach than hot porridge. Slow-release carbs plus protein from yogurt stabilize blood sugar all morning.",
    nutritionHighlights:
      "B vitamins, protein, calcium, fiber, vitamin B6 (from banana).",
  },
  {
    name: "Mediterranean Snack Plate",
    category: "cold_meal",
    prepTime: "5 minutes",
    cookingRequired: false,
    ingredients: [
      "3-4 tablespoons hummus",
      "1/4 cup olives",
      "Pita bread or crackers",
      "Cucumber slices",
      "Cherry tomatoes (if tolerated)",
      "2-3 slices hard cheese",
      "Small handful of almonds",
    ],
    steps: [
      "Arrange everything on a plate or board.",
      "Eat whatever appeals to you in the moment. No pressure to eat it all.",
      "The variety means something will likely appeal even when most food sounds terrible.",
    ],
    whyItWorks:
      "A 'pick and choose' plate takes pressure off when nothing sounds good. Everything is cold, mild, and low-smell. Combines protein, healthy fats, and carbs for balanced nutrition.",
    nutritionHighlights:
      "Protein, calcium, healthy fats, fiber, vitamin B6 (chickpeas in hummus), iron.",
  },

  // --- GINGER RECIPES ---
  {
    name: "Fresh Ginger Tea",
    category: "ginger_recipe",
    prepTime: "10 minutes",
    cookingRequired: true,
    ingredients: [
      "1-2 inch piece of fresh ginger root, thinly sliced or grated",
      "2 cups boiling water",
      "1-2 tablespoons honey",
      "Juice of half a lemon",
      "Optional: fresh mint leaves",
    ],
    steps: [
      "Peel and thinly slice or grate the ginger.",
      "Place ginger in a teapot or mug.",
      "Pour boiling water over the ginger.",
      "Let steep for 5-10 minutes (longer = stronger). Cover to retain heat.",
      "Strain out the ginger pieces.",
      "Add honey and lemon juice. Stir.",
      "Sip slowly while warm. Can also be chilled and served over ice.",
      "Tip: Make a large batch, strain, and refrigerate. Drink cold or reheated throughout the week.",
    ],
    whyItWorks:
      "Fresh ginger contains the highest levels of gingerols, the compounds proven to reduce pregnancy nausea. Lemon adds citric acid (also anti-nausea). Honey soothes the throat if you have been vomiting.",
    nutritionHighlights:
      "Gingerols, citric acid, vitamin C, hydration, natural sugars from honey.",
  },
  {
    name: "Simple Ginger Biscuits",
    category: "ginger_recipe",
    prepTime: "15 minutes prep, 10-11 minutes baking",
    cookingRequired: true,
    ingredients: [
      "375g (3 cups) plain flour",
      "1 teaspoon bicarbonate of soda (baking soda)",
      "3 teaspoons ground ginger",
      "120g (1/2 cup) unsalted butter, cubed and cold",
      "175g (3/4 cup + 2 tbsp) light brown sugar",
      "5 tablespoons golden syrup (or honey)",
      "1 egg",
    ],
    steps: [
      "Preheat oven to 180 degrees C (350 degrees F).",
      "Combine flour, baking soda, and ground ginger in a large bowl.",
      "Add the cold cubed butter and rub together with your fingertips until it resembles breadcrumbs.",
      "Stir in the sugar.",
      "Add the golden syrup and egg. Mix until a smooth dough forms.",
      "Roll out on a floured surface to about 1/2 cm (1/4 inch) thickness.",
      "Cut into rounds or desired shapes.",
      "Place on a lined baking sheet.",
      "Bake for 10-11 minutes until golden at the edges.",
      "Cool on the tray for 5 minutes, then transfer to a wire rack.",
      "Store in an airtight container for up to 1 week.",
      "Tip: Ask someone else to bake these for you if cooking smells are triggering, or bake on a good day and store.",
    ],
    whyItWorks:
      "Batch-bake once, have anti-nausea biscuits on hand for a week. Ground ginger retains its anti-nausea compounds when baked. The bland, slightly sweet cookie is easy on the stomach.",
    nutritionHighlights:
      "Ginger compounds, carbohydrates for energy, small amount of protein from egg.",
  },
  {
    name: "Ginger-Lemon Ice Cubes",
    category: "ginger_recipe",
    prepTime: "10 minutes prep + freezing time",
    cookingRequired: true,
    ingredients: [
      "2 inch piece of fresh ginger, grated",
      "Juice of 2 lemons",
      "2 cups water",
      "2-3 tablespoons honey",
    ],
    steps: [
      "Bring water to a boil. Add grated ginger and simmer for 5 minutes.",
      "Strain out the ginger pieces.",
      "Stir in lemon juice and honey while the liquid is still warm.",
      "Let cool to room temperature.",
      "Pour into ice cube trays.",
      "Freeze for at least 4 hours.",
      "Pop 1-2 cubes into your mouth or into a glass of water when nausea strikes.",
      "These also work beautifully in sparkling water.",
    ],
    whyItWorks:
      "Cold temperature soothes nausea. Sucking on ice is easier than eating or drinking when severely nauseous. Ginger and lemon are the two most effective natural anti-nausea ingredients. Make once, use for weeks.",
    nutritionHighlights:
      "Gingerols, citric acid, vitamin C, hydration.",
  },
];

// -----------------------------------------------------------------------------
// SECTION 5: HYDRATION
// -----------------------------------------------------------------------------

export interface HydrationItem {
  name: string;
  category:
    | "nausea_drink"
    | "electrolyte"
    | "safe_tea"
    | "unsafe_tea"
    | "popsicle_ice";
  description: string;
  howToMake?: string;
  safetyNote?: string;
}

export const HYDRATION_GUIDE: HydrationItem[] = [
  // --- BEST DRINKS FOR NAUSEA ---
  {
    name: "Cold Water with Lemon",
    category: "nausea_drink",
    description:
      "The simplest and most effective nausea drink. Cold temperature soothes the stomach, and lemon's citric acid aids digestion. Even the scent of lemon has been proven to reduce nausea in clinical studies.",
    howToMake:
      "Add 2-3 thin lemon slices or a squeeze of lemon juice to a glass of cold water. Add ice if desired. Sip slowly through a straw.",
  },
  {
    name: "Sparkling / Seltzer Water",
    category: "nausea_drink",
    description:
      "The carbonation helps release trapped gas in the stomach, which can worsen nausea. Bubbles can make water more appealing when flat water is unappealing. Choose plain or with natural citrus flavor.",
    howToMake:
      "Pour chilled sparkling water over ice. Add a squeeze of lemon or lime. Sip slowly. Avoid sparkling water with added sugar or artificial sweeteners.",
  },
  {
    name: "Diluted Apple Juice",
    category: "nausea_drink",
    description:
      "Provides gentle natural sugars to stabilize blood sugar without overwhelming the stomach. The mild sweetness is well-tolerated. Diluting it prevents the sugar content from being too high.",
    howToMake:
      "Mix half apple juice, half cold water. Serve chilled. Sip in small amounts.",
  },
  {
    name: "Warm (Not Hot) Broth",
    category: "nausea_drink",
    description:
      "Chicken or vegetable broth provides sodium, potassium, and other electrolytes critical for rehydration after vomiting. A warm mug of broth is also comforting and provides some protein.",
    howToMake:
      "Warm store-bought broth in a mug (microwave or stovetop). Do not make it too hot, as steam carries smell. Sip slowly like tea. Can also be frozen into ice cubes for hot days.",
  },
  {
    name: "Flat Ginger Ale",
    category: "nausea_drink",
    description:
      "Classic nausea remedy. The ginger (if made with real ginger) calms the stomach, and the sugar provides quick energy. Letting it go flat reduces bloating from carbonation. Note: many brands contain very little real ginger.",
    howToMake:
      "Pour ginger ale into a glass and let it sit for 15-20 minutes to flatten, or stir vigorously. Check the label for real ginger content. Sip at room temperature or slightly cold.",
    safetyNote:
      "Watch sugar content. Choose brands listing 'ginger extract' or 'ginger root' in ingredients, not just 'natural flavors.'",
  },

  // --- ELECTROLYTE DRINKS ---
  {
    name: "Coconut Water",
    category: "electrolyte",
    description:
      "Nature's electrolyte drink. High in potassium, contains sodium, magnesium, and natural sugars. Helps replace what you lose through vomiting. Mild, slightly sweet taste is generally well-tolerated.",
    howToMake:
      "Drink chilled, straight from the container. Can also be blended into smoothies or frozen into ice cubes. Choose brands with no added sugar.",
  },
  {
    name: "Homemade Oral Rehydration Solution",
    category: "electrolyte",
    description:
      "When vomiting is frequent, you need to replace electrolytes purposefully. This WHO-style recipe is simple and effective. Better than sugary sports drinks.",
    howToMake:
      "Mix: 1 liter (4 cups) water + 6 teaspoons sugar + 1/2 teaspoon salt. Stir until dissolved. Add a squeeze of lemon or orange juice for flavor and vitamin C. Sip throughout the day. Refrigerate.",
  },
  {
    name: "Pregnancy-Safe Sports Drinks",
    category: "electrolyte",
    description:
      "Commercial electrolyte drinks like Gatorade, Powerade, or Pedialyte can help replace sodium, potassium, and other minerals. Useful when nausea prevents eating solid food.",
    safetyNote:
      "Choose low-sugar versions when possible. Pedialyte has a better electrolyte-to-sugar ratio than most sports drinks. Avoid energy drink brands. Look for drinks specifically formulated for pregnancy if available in your area.",
  },
  {
    name: "Watermelon Electrolyte Water",
    category: "electrolyte",
    description:
      "Watermelon is 92% water and naturally contains electrolytes (potassium, magnesium) plus vitamin B6 for nausea relief. The pink color can make hydration more appealing.",
    howToMake:
      "Blend 2 cups cubed watermelon with 1 cup cold water. Strain if desired. Add a pinch of salt and a squeeze of lime. Serve over ice.",
  },

  // --- SAFE HERBAL TEAS ---
  {
    name: "Ginger Tea",
    category: "safe_tea",
    description:
      "The most evidence-backed herbal tea for pregnancy nausea. Gingerols relax gastrointestinal smooth muscle and accelerate gastric emptying. Safe in moderate amounts (up to 1g dried ginger per day, or 4 cups of ginger tea).",
    howToMake:
      "Steep 1-2 thin slices of fresh ginger in boiling water for 5-10 minutes. Strain. Add honey and lemon to taste.",
    safetyNote:
      "Safe up to approximately 1 gram of dried ginger per day (equivalent to about 4 cups of tea). Excessive amounts may thin blood.",
  },
  {
    name: "Peppermint Tea",
    category: "safe_tea",
    description:
      "Menthol in peppermint relaxes stomach muscles and reduces nausea. The strong, clean scent can override nauseous feelings. Also helps with bloating and gas. Widely considered safe during pregnancy in moderate amounts.",
    howToMake:
      "Steep 1 peppermint tea bag or 5-6 fresh peppermint leaves in boiling water for 5 minutes. Can be served warm or iced.",
    safetyNote:
      "Safe in food/tea amounts. May worsen heartburn/acid reflux in some women. If you have reflux, try ginger tea instead.",
  },
  {
    name: "Lemon Balm Tea",
    category: "safe_tea",
    description:
      "Calming and mildly citrus-flavored. Helps with both nausea and the anxiety that can accompany it. Promotes relaxation without drowsiness.",
    howToMake:
      "Steep 1 teaspoon dried lemon balm (or 4-5 fresh leaves) in boiling water for 5-7 minutes.",
    safetyNote: "Generally considered safe in moderate tea-drinking amounts.",
  },
  {
    name: "Red Raspberry Leaf Tea",
    category: "safe_tea",
    description:
      "Rich in iron, calcium, and B vitamins. Traditionally used to strengthen the uterus. Most midwives and OBs consider it safe throughout pregnancy, though some suggest waiting until the second trimester.",
    safetyNote:
      "Some practitioners recommend starting this tea in the second trimester (after week 12-14). Check with your healthcare provider. 1-3 cups per day is the typical recommendation.",
  },
  {
    name: "Spearmint Tea",
    category: "safe_tea",
    description:
      "Gentler than peppermint but still effective for nausea. Has a sweeter, milder mint flavor. Less likely to aggravate acid reflux than peppermint.",
    howToMake:
      "Steep 1 tea bag or fresh spearmint leaves in boiling water for 3-5 minutes.",
    safetyNote: "Considered safe in normal tea-drinking amounts during pregnancy.",
  },

  // --- TEAS TO AVOID ---
  {
    name: "Chamomile Tea",
    category: "unsafe_tea",
    description:
      "Although commonly considered calming, some research links chamomile to adverse perinatal outcomes. It may potentially slow a baby's heart rate, and has been associated with uterine stimulation in some studies.",
    safetyNote:
      "Controversial. Some providers say occasional use is fine; others advise avoiding it entirely. Best to err on the side of caution or check with your doctor.",
  },
  {
    name: "Licorice Root Tea",
    category: "unsafe_tea",
    description:
      "Contains glycyrrhizin, which can affect hormone levels and blood pressure. High consumption has been linked to preterm birth and developmental issues.",
    safetyNote: "Avoid during pregnancy.",
  },
  {
    name: "Dong Quai Tea",
    category: "unsafe_tea",
    description:
      "Can stimulate uterine contractions. Used in traditional Chinese medicine but not considered safe during pregnancy.",
    safetyNote: "Avoid during pregnancy.",
  },
  {
    name: "Black Cohosh / Blue Cohosh Tea",
    category: "unsafe_tea",
    description:
      "Both can cause uterine contractions and have been linked to birth complications. Sometimes used to induce labor at full term, but dangerous earlier.",
    safetyNote: "Avoid during pregnancy.",
  },
  {
    name: "Pennyroyal Tea",
    category: "unsafe_tea",
    description:
      "Considered toxic during pregnancy. Can cause liver damage and has historically been used as an abortifacient.",
    safetyNote: "Absolutely avoid during pregnancy. Dangerous.",
  },
  {
    name: "Rosemary, Sage, and Turmeric Teas (in large amounts)",
    category: "unsafe_tea",
    description:
      "In culinary amounts (cooking spices) these are fine. However, concentrated tea or supplement forms may stimulate uterine contractions.",
    safetyNote:
      "Small amounts in food are safe. Avoid concentrated teas or supplements of these herbs.",
  },

  // --- POPSICLE AND ICE CHIP IDEAS ---
  {
    name: "Lemon-Ginger Nausea Popsicles",
    category: "popsicle_ice",
    description:
      "When eating and drinking feel impossible, sucking on a popsicle can provide hydration and nausea relief. The cold numbs nausea receptors in the mouth and throat.",
    howToMake:
      "Brew strong ginger tea (see recipe above). Mix with juice of 2 lemons and 2-3 tablespoons of honey. Let cool. Pour into popsicle molds and freeze for 4+ hours. Pop one out when nausea is severe.",
  },
  {
    name: "Coconut Water Fruit Popsicles",
    category: "popsicle_ice",
    description:
      "Natural electrolyte replacement in frozen form. The fruit adds vitamins and makes them more appealing.",
    howToMake:
      "Blend 1 cup coconut water with 1/2 cup frozen fruit (mango, strawberry, or watermelon). Add a squeeze of lime and 1 teaspoon of honey. Pour into molds. Freeze. Makes 4-6 popsicles depending on mold size.",
  },
  {
    name: "Mint-Lime Ice Cubes",
    category: "popsicle_ice",
    description:
      "Subtle flavored ice cubes to suck on throughout the day. Mint and lime both combat nausea. Drop them into plain water for gentle flavor.",
    howToMake:
      "Muddle 8-10 fresh mint leaves with juice of 1 lime and 1 tablespoon of honey. Add 1.5 cups of water, stir well. Pour into ice cube trays. Freeze. Use 2-3 cubes in a glass of water, or suck on them directly.",
  },
  {
    name: "Plain Ice Chips",
    category: "popsicle_ice",
    description:
      "When nothing else is tolerated, plain ice chips provide hydration without requiring swallowing liquid. The cold can numb nausea. Chewing or sucking on ice keeps you occupied, which can distract from nausea.",
    howToMake:
      "Freeze water in ice cube trays. Crush cubes in a towel with a rolling pin, or use the crushed ice setting on your freezer. Keep a cup by your bed and sofa.",
  },
  {
    name: "Frozen Fruit Cubes (Watermelon, Grape, Orange)",
    category: "popsicle_ice",
    description:
      "Nature's popsicles. Frozen fruit provides hydration, natural sugars, and vitamins in a cold, soothing form. No preparation beyond freezing.",
    howToMake:
      "Cut watermelon into 1-inch cubes and freeze flat on a tray. Freeze whole grapes. Peel and segment oranges, freeze segments. Store in freezer bags. Pop 2-3 pieces at a time.",
  },
];

// --- HYDRATION TIMING AND AMOUNTS ---

export interface HydrationGuideline {
  title: string;
  details: string;
}

export const HYDRATION_GUIDELINES: HydrationGuideline[] = [
  {
    title: "Daily Target",
    details:
      "Aim for at least 8-10 cups (2-2.5 liters) of fluid per day during pregnancy. This includes water, teas, broths, smoothies, and water-rich foods like watermelon and cucumber. If you are vomiting, you need more to compensate for losses.",
  },
  {
    title: "When to Drink",
    details:
      "Drink fluids 30 minutes before or 30 minutes after eating, NOT with meals. Drinking with food fills the stomach too quickly, worsening nausea. Sip small amounts continuously throughout the day rather than gulping large glasses.",
  },
  {
    title: "Morning Hydration",
    details:
      "Do NOT drink water first thing on a completely empty stomach, as this can trigger nausea. Eat 2-3 dry crackers first. Wait 15-20 minutes. Then begin sipping water or tea slowly.",
  },
  {
    title: "During Vomiting Episodes",
    details:
      "Wait 30-60 minutes after vomiting before trying to drink. Then start with tiny sips (1-2 tablespoons at a time) of clear fluids: water, broth, electrolyte drink, or flat ginger ale. Gradually increase the amount as tolerated. Ice chips can be a good starting point.",
  },
  {
    title: "Signs of Dehydration to Watch For",
    details:
      "Dark yellow or amber urine (aim for pale yellow), dry mouth and lips, dizziness when standing up, headache, producing very little urine. If you cannot keep any fluids down for 12+ hours, contact your healthcare provider as you may need IV fluids.",
  },
  {
    title: "Making Water More Appealing",
    details:
      "If plain water is unappealing (common during nausea), try: adding fruit slices (lemon, lime, cucumber, berries), using a straw (sometimes easier than sipping from a glass), trying different temperatures (ice cold vs. room temperature), switching to sparkling water, or flavoring with a tiny splash of juice.",
  },
  {
    title: "Caffeine Limit",
    details:
      "Limit caffeine to 200mg per day during pregnancy (roughly one 12oz cup of coffee). Green tea has less caffeine (~25-50mg per cup) and is generally well-tolerated. Herbal teas are naturally caffeine-free. If coffee triggers nausea, switch to cold brew (less acidic) or skip it entirely.",
  },
];

// -----------------------------------------------------------------------------
// SECTION 6: GENERAL SURVIVAL TIPS
// -----------------------------------------------------------------------------

export interface SurvivalTip {
  title: string;
  details: string;
}

export const SURVIVAL_TIPS: SurvivalTip[] = [
  {
    title: "The 13-Week Horizon",
    details:
      "You are at 13 weeks. For the majority of women, nausea begins to improve between weeks 12-16 as the placenta takes over hormone production. You are likely near the turning point. Some women feel better suddenly, others gradually. Either way, relief is usually coming soon.",
  },
  {
    title: "Nutrition Guilt",
    details:
      "If all you can eat is crackers and bananas for a few weeks, that is OKAY. Your baby is drawing from your nutrient stores. The first trimester is about survival, not perfect nutrition. Eat whatever you can keep down. Nutritional variety can come later when nausea fades.",
  },
  {
    title: "Smell Management",
    details:
      "Open windows while cooking (or better, have someone else cook). Use a fan to blow cooking smells away from you. Eat cold foods to minimize aromas. Keep a lemon or peppermint essential oil nearby to sniff when odors trigger nausea.",
  },
  {
    title: "B6 + Doxylamine (Unisom)",
    details:
      "The combination of 25mg vitamin B6 + 12.5mg doxylamine (the active ingredient in Unisom SleepTabs) is the first-line medical treatment for pregnancy nausea recommended by ACOG. It was previously sold as the prescription drug Diclegis/Diclectin. Talk to your doctor before starting this, but it is widely considered safe and effective.",
  },
  {
    title: "When to Seek Medical Help",
    details:
      "Contact your healthcare provider if: you cannot keep any food or fluid down for 24 hours, you are losing weight, your urine is very dark or you are urinating very infrequently, you feel dizzy or faint, or you have a racing heartbeat. These may be signs of hyperemesis gravidarum, which requires medical treatment.",
  },
  {
    title: "Acupressure Wristbands",
    details:
      "Sea-Bands or similar acupressure wristbands apply pressure to the P6 (Nei Guan) point on the inner wrist. Some studies show they reduce nausea. They are drug-free and have no side effects. Worth trying as an addition to dietary strategies.",
  },
];
