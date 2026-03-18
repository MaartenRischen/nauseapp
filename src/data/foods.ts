export interface Food {
  name: string;
  why: string;
  category: 'nausea-fighter' | 'energy-booster' | 'hydration' | 'avoid';
  icon: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  prepTime: string;
  ingredients: string[];
  steps: string[];
  icon: string;
  tags: string[];
}

export const nauseaFighters: Food[] = [
  { name: 'Ginger (fresh, tea, candy)', why: 'Blocks serotonin receptors in the gut; most proven natural anti-nausea remedy', icon: '🫚', category: 'nausea-fighter' },
  { name: 'Plain crackers', why: 'Absorbs stomach acid; bland and easy to tolerate', icon: '🍘', category: 'nausea-fighter' },
  { name: 'Lemon (whole, juice, zest)', why: 'Sour taste and fresh scent naturally suppress nausea signals', icon: '🍋', category: 'nausea-fighter' },
  { name: 'Dry toast', why: 'Gentle on stomach; absorbs acid; low smell when cold', icon: '🍞', category: 'nausea-fighter' },
  { name: 'Bananas', why: 'Easy to digest, replace potassium lost from vomiting, natural antacid', icon: '🍌', category: 'nausea-fighter' },
  { name: 'Plain rice', why: 'Ultra-bland, starchy, and easy on the stomach', icon: '🍚', category: 'nausea-fighter' },
  { name: 'Applesauce', why: 'Gentle on stomach, provides natural sugar without being heavy', icon: '🍎', category: 'nausea-fighter' },
  { name: 'Watermelon', why: 'Hydrating, mild flavor, cold — hits three anti-nausea points', icon: '🍉', category: 'nausea-fighter' },
  { name: 'Peppermint tea', why: 'Relaxes stomach muscles and reduces nausea signals', icon: '🌿', category: 'nausea-fighter' },
  { name: 'Cold yogurt', why: 'Protein + probiotics; cold temperature reduces nausea trigger', icon: '🥛', category: 'nausea-fighter' },
  { name: 'Pickles', why: 'Sour/salty combo can cut through nausea; replaces electrolytes', icon: '🥒', category: 'nausea-fighter' },
  { name: 'Potato (plain, baked)', why: 'Bland starch that absorbs acid; filling without strong flavor', icon: '🥔', category: 'nausea-fighter' },
  { name: 'Pretzels', why: 'Salty + starchy; help settle stomach; easy to nibble', icon: '🥨', category: 'nausea-fighter' },
  { name: 'Cold grapes (frozen)', why: 'Hydrating, refreshing, easy to eat one at a time', icon: '🍇', category: 'nausea-fighter' },
  { name: 'Popsicles', why: 'Hydration + cold + sugar in small amounts; great when you can\'t eat', icon: '🍦', category: 'nausea-fighter' },
];

export const energyBoosters: Food[] = [
  { name: 'Eggs', why: 'Complete protein + iron + B12 for sustained energy', icon: '🥚', category: 'energy-booster' },
  { name: 'Nuts & nut butter', why: 'Healthy fats + protein for lasting energy; portable snack', icon: '🥜', category: 'energy-booster' },
  { name: 'Oatmeal', why: 'Complex carbs for steady energy; iron and fiber', icon: '🥣', category: 'energy-booster' },
  { name: 'Avocado', why: 'Healthy fats, folate, potassium — pregnancy superfood', icon: '🥑', category: 'energy-booster' },
  { name: 'Sweet potato', why: 'Complex carbs + vitamin A + fiber for sustained energy', icon: '🍠', category: 'energy-booster' },
  { name: 'Spinach & leafy greens', why: 'Iron + folate to fight anemia-related fatigue', icon: '🥬', category: 'energy-booster' },
  { name: 'Lean meat / chicken', why: 'Iron + protein; prevents anemia which causes extreme fatigue', icon: '🍗', category: 'energy-booster' },
  { name: 'Berries', why: 'Natural sugar for quick energy + antioxidants + vitamin C', icon: '🫐', category: 'energy-booster' },
  { name: 'Whole grain bread', why: 'Slow-release carbs keep blood sugar stable', icon: '🍞', category: 'energy-booster' },
  { name: 'Greek yogurt', why: 'Double the protein of regular yogurt; probiotics for gut health', icon: '🥛', category: 'energy-booster' },
  { name: 'Lentils & beans', why: 'Iron + protein + complex carbs — triple energy boost', icon: '🫘', category: 'energy-booster' },
  { name: 'Oranges', why: 'Vitamin C helps iron absorption; natural sugar for quick energy', icon: '🍊', category: 'energy-booster' },
];

export const hydrationOptions: Food[] = [
  { name: 'Water with lemon', why: 'Basic hydration + nausea relief from lemon', icon: '🍋', category: 'hydration' },
  { name: 'Coconut water', why: 'Natural electrolytes, potassium, gentle sweetness', icon: '🥥', category: 'hydration' },
  { name: 'Ginger tea', why: 'Anti-nausea + hydration in one; caffeine-free', icon: '🫚', category: 'hydration' },
  { name: 'Cucumber water', why: 'Refreshing and mild; almost no taste for sensitive moments', icon: '🥒', category: 'hydration' },
  { name: 'Watermelon juice', why: 'Hydrating, natural sugar, gentle on stomach', icon: '🍉', category: 'hydration' },
  { name: 'Herbal tea (chamomile)', why: 'Calming, caffeine-free, gentle on stomach', icon: '🍵', category: 'hydration' },
  { name: 'Diluted fruit juice', why: 'Easier to tolerate than plain water; provides some sugar', icon: '🧃', category: 'hydration' },
  { name: 'Sparkling water', why: 'The carbonation can settle nausea for some women', icon: '🫧', category: 'hydration' },
];

export const foodsToAvoid: Food[] = [
  { name: 'Raw fish / sushi', why: 'Risk of parasites and bacteria; can cause listeriosis', icon: '🍣', category: 'avoid' },
  { name: 'Unpasteurized cheese', why: 'Risk of listeria; includes brie, camembert, blue cheese', icon: '🧀', category: 'avoid' },
  { name: 'Raw/undercooked eggs', why: 'Salmonella risk; includes homemade mayo, raw cookie dough', icon: '🥚', category: 'avoid' },
  { name: 'Excessive caffeine', why: 'Limit to 200mg/day (1-2 cups coffee); crosses placenta', icon: '☕', category: 'avoid' },
  { name: 'High-mercury fish', why: 'Avoid shark, swordfish, king mackerel, tilefish', icon: '🐟', category: 'avoid' },
  { name: 'Deli meats (unless heated)', why: 'Listeria risk unless heated to steaming temperature', icon: '🥩', category: 'avoid' },
  { name: 'Raw sprouts', why: 'High risk of salmonella and E. coli contamination', icon: '🌱', category: 'avoid' },
  { name: 'Alcohol', why: 'No safe amount during pregnancy; crosses placenta directly', icon: '🍷', category: 'avoid' },
  { name: 'Greasy/fried foods', why: 'Slow to digest, worsen nausea, can trigger acid reflux', icon: '🍟', category: 'avoid' },
  { name: 'Strong spicy foods', why: 'Can worsen nausea and acid reflux; irritates stomach lining', icon: '🌶️', category: 'avoid' },
];

export const recipes: Recipe[] = [
  {
    id: 'ginger-lemon-tea',
    name: 'Soothing Ginger-Lemon Tea',
    description: 'The ultimate anti-nausea drink. Fresh ginger is more effective than powdered.',
    prepTime: '5 min',
    icon: '🍵',
    tags: ['nausea', 'hydration', 'warm'],
    ingredients: ['1 inch fresh ginger, sliced', '1 cup hot water', 'Juice of half a lemon', '1 tsp honey (optional)'],
    steps: ['Slice fresh ginger into thin rounds', 'Place in a mug and pour hot water over', 'Steep for 5-10 minutes (longer = stronger)', 'Add lemon juice and honey if desired', 'Sip slowly throughout the day'],
  },
  {
    id: 'banana-smoothie',
    name: 'Gentle Banana Smoothie',
    description: 'Cold, creamy, and packed with nutrients. The banana coats the stomach while the protein sustains you.',
    prepTime: '3 min',
    icon: '🍌',
    tags: ['energy', 'cold', 'protein'],
    ingredients: ['1 ripe banana', '1/2 cup Greek yogurt', '1/2 cup milk or almond milk', '1 tbsp peanut butter', 'Handful of ice'],
    steps: ['Add all ingredients to blender', 'Blend until smooth', 'Pour and sip slowly', 'Can add a handful of spinach for iron (you won\'t taste it!)'],
  },
  {
    id: 'overnight-oats',
    name: 'Easy Overnight Oats',
    description: 'Prepare at night, grab from the fridge in the morning. Cold and gentle on the stomach.',
    prepTime: '5 min (+ overnight)',
    icon: '🥣',
    tags: ['energy', 'cold', 'prep-ahead'],
    ingredients: ['1/2 cup rolled oats', '1/2 cup milk or yogurt', '1 tbsp chia seeds', '1 tbsp honey or maple syrup', 'Berries for topping'],
    steps: ['Mix oats, milk, chia seeds, and sweetener in a jar', 'Cover and refrigerate overnight', 'In the morning, stir and add berries', 'Eat cold — no cooking smells!'],
  },
  {
    id: 'avocado-toast',
    name: 'Simple Avocado Toast',
    description: 'Healthy fats and complex carbs. Quick energy that lasts. Can be made with minimal cooking.',
    prepTime: '3 min',
    icon: '🥑',
    tags: ['energy', 'quick', 'filling'],
    ingredients: ['1 slice whole grain bread (toasted or not)', '1/2 ripe avocado', 'Pinch of salt', 'Squeeze of lemon', 'Optional: everything bagel seasoning'],
    steps: ['Toast bread if tolerated (or eat plain)', 'Mash avocado and spread on bread', 'Add salt and lemon juice', 'Sprinkle seasoning if desired'],
  },
  {
    id: 'fruit-popsicles',
    name: 'Homemade Fruit Popsicles',
    description: 'Perfect for when eating feels impossible. Cold and hydrating. Make a batch on a good day!',
    prepTime: '5 min (+ 4hrs freezing)',
    icon: '🍦',
    tags: ['nausea', 'hydration', 'cold'],
    ingredients: ['1 cup mixed berries or watermelon', '1/2 cup yogurt or coconut water', '1 tbsp honey', 'Squeeze of lemon'],
    steps: ['Blend fruit with yogurt/coconut water and honey', 'Pour into popsicle molds or small cups', 'Add popsicle sticks', 'Freeze for 4+ hours', 'Pop one out when nausea hits'],
  },
  {
    id: 'crackers-hummus',
    name: 'Crackers & Mild Hummus',
    description: 'Protein from chickpeas + bland crackers = gentle but sustaining snack.',
    prepTime: '1 min',
    icon: '🍘',
    tags: ['snack', 'protein', 'easy'],
    ingredients: ['Plain crackers or rice cakes', 'Mild hummus (plain or lemon)', 'Optional: cucumber slices'],
    steps: ['Spread hummus on crackers', 'Top with cucumber if desired', 'Eat slowly, one at a time', 'Great for grazing throughout the day'],
  },
  {
    id: 'chicken-broth',
    name: 'Warm Chicken Broth',
    description: 'When you can\'t eat solid food, warm broth provides protein, sodium, and hydration.',
    prepTime: '2 min',
    icon: '🍜',
    tags: ['nausea', 'warm', 'hydration'],
    ingredients: ['1 cup low-sodium chicken broth', 'Squeeze of lemon', 'Small handful of plain noodles (optional)', 'Pinch of salt'],
    steps: ['Heat broth gently (don\'t boil)', 'Add lemon juice', 'Sip slowly from a mug', 'Add small noodles if you can handle more'],
  },
  {
    id: 'energy-bites',
    name: 'No-Bake Energy Bites',
    description: 'Make a batch for the week. Grab one whenever energy dips. Protein + healthy fats + oats.',
    prepTime: '10 min',
    icon: '🟤',
    tags: ['energy', 'snack', 'prep-ahead'],
    ingredients: ['1 cup oats', '1/2 cup peanut butter', '1/3 cup honey', '1/2 cup chocolate chips or dried fruit', '2 tbsp chia or flax seeds'],
    steps: ['Mix all ingredients in a bowl', 'Roll into small balls (about 1 inch)', 'Place on a lined tray', 'Refrigerate for 30 minutes', 'Store in fridge for up to a week'],
  },
  {
    id: 'cold-pasta-salad',
    name: 'Cold Pasta Salad',
    description: 'No hot cooking smells! Make ahead and eat cold from the fridge. Surprisingly satisfying.',
    prepTime: '15 min',
    icon: '🍝',
    tags: ['cold', 'filling', 'prep-ahead'],
    ingredients: ['2 cups cooked pasta (cooled)', '1/2 cup cherry tomatoes, halved', '1/2 cup cucumber, diced', '1/4 cup mild feta or mozzarella', 'Light olive oil + lemon dressing'],
    steps: ['Cook pasta according to package, drain and cool', 'Chop vegetables', 'Toss pasta with vegetables and cheese', 'Dress lightly with olive oil and lemon', 'Refrigerate and eat cold throughout the day'],
  },
  {
    id: 'frozen-grapes',
    name: 'Frozen Grape Snack',
    description: 'Nature\'s candy. Frozen grapes are like little popsicles — refreshing and easy to eat one at a time.',
    prepTime: '1 min (+ 2hrs freezing)',
    icon: '🍇',
    tags: ['snack', 'cold', 'easy'],
    ingredients: ['Green or red grapes', 'That\'s it!'],
    steps: ['Wash grapes and remove from stems', 'Spread on a baking sheet', 'Freeze for 2+ hours', 'Transfer to a freezer bag', 'Pop a few whenever you need a refreshing snack'],
  },
];

export const mealTimingTips = [
  { time: 'Before getting up', tip: 'Eat 2-3 plain crackers or dry cereal while still in bed. Wait 15 minutes before standing.', icon: '🛏️' },
  { time: 'Breakfast (small)', tip: 'Cold yogurt with banana, or plain toast with a small amount of peanut butter. Keep it bland.', icon: '🌅' },
  { time: 'Mid-morning snack', tip: 'A handful of nuts, cheese stick, or a few pretzels. Don\'t let yourself get hungry.', icon: '🥜' },
  { time: 'Lunch (small)', tip: 'Cold sandwich, crackers with hummus, or a gentle smoothie. Avoid hot, aromatic foods.', icon: '🥪' },
  { time: 'Afternoon snack', tip: 'Fruit, yogurt, or an energy bite. This is when fatigue peaks — protein helps.', icon: '🍎' },
  { time: 'Early dinner', tip: 'Eat earlier rather than later. Plain pasta, rice with mild chicken, or a cold salad.', icon: '🍽️' },
  { time: 'Evening snack', tip: 'Something with protein: cheese, nuts, or yogurt. Prevents overnight blood sugar drop.', icon: '🌙' },
  { time: 'Bedtime', tip: 'A small protein snack 30 min before sleep helps prevent tomorrow\'s morning nausea.', icon: '😴' },
];
