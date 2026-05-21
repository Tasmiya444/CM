import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Generate Random Grocery Name
 * description: Generate a random grocery name and store in $[groceryName]
 * actionType: custom_generate_random_grocery_name
 * context: shared
 * needsLocator: false
 * category: Data Generation
 */
export async function generateRandomGroceryName(ctx: WalnutContext) {
  const groceries = [
    'Apples', 'Bananas', 'Carrots', 'Broccoli', 'Spinach',
    'Tomatoes', 'Potatoes', 'Onions', 'Garlic', 'Ginger',
    'Milk', 'Butter', 'Cheese', 'Yogurt', 'Eggs',
    'Bread', 'Rice', 'Pasta', 'Oats', 'Flour',
    'Chicken Breast', 'Ground Beef', 'Salmon', 'Tuna', 'Shrimp',
    'Orange Juice', 'Olive Oil', 'Honey', 'Peanut Butter', 'Jam',
  ];

  const randomIndex = Math.floor(Math.random() * groceries.length);
  const groceryName = groceries[randomIndex];

  ctx.log('Generated grocery name: ' + groceryName);
  ctx.setVariable(ctx.args[0], groceryName); // args[0] = "groceryName" (from $[groceryName])
}
