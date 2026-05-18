export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export type MealEntry = {
  id: string;
  day: string;
  mealType: MealType;
  recipeName: string;
  calories: number;
};

export type Recipe = {
  id: string;
  title: string;
  image: string;
  prepTime: number;
  calories: number;
  tags: string[];
  favorite: boolean;
};

export type GroceryItem = {
  id: string;
  name: string;
  category: string;
  quantity: string;
  checked: boolean;
};

export type Nutrition = {
  dailyCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  hydration: number;
};

export type Profile = {
  name: string;
  avatar: string;
  planStyle: string;
  calorieTarget: number;
  goal: string;
};
