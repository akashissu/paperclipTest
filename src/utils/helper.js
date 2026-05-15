// Utility functions for meal planning
export function calculateCalories(meal) {
  return meal.ingredients.reduce((total, item) => total + item.calories, 0);
}
