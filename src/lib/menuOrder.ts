// Category ordering used on every vendor menu.
// Food is always shown first, then extras/sides, and drinks last.
const DRINK_PATTERN =
  /\b(drinks?|beverages?|juices?|waters?|smoothies?|sodas?|wines?|beers?|cocktails?|mocktails?|malts?|yoghurts?|yogurts?|chapman|zobo|kunu|milkshakes?|parfaits?|lassi|teas?|coffees?|energy drinks?)\b/i;

const EXTRAS_PATTERN =
  /\b(extras?|sides?|containers?|sauces?|dips?|add-?ons?|additions?|take-?aways?|packaging|toppings?|condiments?)\b/i;

const FOOD_PRIORITY = 100;
const EXTRAS_PRIORITY = 800;
const DRINKS_PRIORITY = 900;

export const getCategoryPriority = (category: string) => {
  if (DRINK_PATTERN.test(category)) return DRINKS_PRIORITY;
  if (EXTRAS_PATTERN.test(category)) return EXTRAS_PRIORITY;
  return FOOD_PRIORITY;
};

/**
 * Sort categories so food always comes before extras/sides, and drinks come last.
 * The original order is kept within each group.
 */
export const sortMenuCategories = (categories: string[]): string[] => {
  const seen = new Set<string>();

  return categories
    .map((category, index) => ({ category, index, trimmed: category.trim() }))
    .filter(({ trimmed }) => {
      if (!trimmed || seen.has(trimmed)) return false;
      seen.add(trimmed);
      return true;
    })
    .sort(
      (a, b) =>
        getCategoryPriority(a.trimmed) - getCategoryPriority(b.trimmed) || a.index - b.index
    )
    .map(({ category }) => category);
};
