import type { GroceryItem, MealEntry, Nutrition, Profile, Recipe } from '../types/meal-planner';

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const meals: MealEntry[] = [
  { id: 'm1', day: 'Mon', mealType: 'Breakfast', recipeName: 'Berry Yogurt Bowl', calories: 320 },
  { id: 'm2', day: 'Mon', mealType: 'Lunch', recipeName: 'Chicken Quinoa Salad', calories: 520 },
  { id: 'm3', day: 'Mon', mealType: 'Dinner', recipeName: 'Salmon + Greens', calories: 610 },
  { id: 'm4', day: 'Tue', mealType: 'Breakfast', recipeName: 'Avocado Toast', calories: 360 },
  { id: 'm5', day: 'Tue', mealType: 'Lunch', recipeName: 'Turkey Wrap', calories: 470 },
  { id: 'm6', day: 'Wed', mealType: 'Dinner', recipeName: 'Lentil Pasta', calories: 550 },
  { id: 'm7', day: 'Fri', mealType: 'Snack', recipeName: 'Trail Mix Cup', calories: 220 }
];

export const recipes: Recipe[] = [
  {
    id: 'r1',
    title: 'Mediterranean Power Bowl',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900',
    prepTime: 20,
    calories: 540,
    tags: ['High Protein', 'Quick'],
    favorite: true
  },
  {
    id: 'r2',
    title: 'Citrus Chicken Stir-Fry',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900',
    prepTime: 25,
    calories: 490,
    tags: ['Balanced', 'Meal Prep'],
    favorite: false
  },
  {
    id: 'r3',
    title: 'Overnight Oats Delight',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900',
    prepTime: 10,
    calories: 330,
    tags: ['Breakfast', 'Fiber'],
    favorite: true
  }
];

export const groceryList: GroceryItem[] = [
  { id: 'g1', name: 'Chicken Breast', category: 'Protein', quantity: '900g', checked: false },
  { id: 'g2', name: 'Spinach', category: 'Produce', quantity: '2 bags', checked: false },
  { id: 'g3', name: 'Greek Yogurt', category: 'Dairy', quantity: '1 tub', checked: true },
  { id: 'g4', name: 'Quinoa', category: 'Pantry', quantity: '500g', checked: false },
  { id: 'g5', name: 'Blueberries', category: 'Produce', quantity: '2 boxes', checked: true }
];

export const nutritionSummary: Nutrition = {
  dailyCalories: 1980,
  protein: 132,
  carbs: 210,
  fat: 64,
  hydration: 78
};

export const favorites = recipes.filter((recipe) => recipe.favorite);

export const profile: Profile = {
  name: 'Sofia Clark',
  avatar: 'SC',
  planStyle: 'Balanced + High Protein',
  calorieTarget: 2100,
  goal: 'Build consistent weekly meal prep habits'
};
