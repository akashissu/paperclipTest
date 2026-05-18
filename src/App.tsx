import { MealPlannerLayout } from './components/layout/meal-planner-layout';
import { TopHeader } from './components/layout/top-header';
import { WeeklyCalendar } from './components/planner/weekly-calendar';
import { RecipeGrid } from './components/recipes/recipe-grid';
import { GroceryListPanel } from './components/grocery/grocery-list-panel';
import { NutritionSummary } from './components/nutrition/nutrition-summary';
import { FavoritesSection } from './components/favorites/favorites-section';
import { ProfilePanel } from './components/profile/profile-panel';

export default function App() {
  return (
    <MealPlannerLayout>
      <TopHeader />
      <div className="content-grid">
        <section className="main-column">
          <WeeklyCalendar />
          <RecipeGrid />
        </section>
        <aside className="side-column">
          <GroceryListPanel />
          <NutritionSummary />
          <FavoritesSection />
          <ProfilePanel />
        </aside>
      </div>
    </MealPlannerLayout>
  );
}
