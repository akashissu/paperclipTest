import { nutritionSummary } from '../../data/meal-planner-data';
import { Card } from '../ui/card';

export function NutritionSummary() {
  return (
    <section>
      <div className="section-head"><h2>Nutrition summary</h2></div>
      <Card>
        <div className="nutrition-grid">
          <div><p className="muted small">Daily Calories</p><p className="metric">{nutritionSummary.dailyCalories}</p></div>
          <div><p className="muted small">Protein</p><p className="metric">{nutritionSummary.protein}g</p></div>
          <div><p className="muted small">Carbs</p><p className="metric">{nutritionSummary.carbs}g</p></div>
          <div><p className="muted small">Fat</p><p className="metric">{nutritionSummary.fat}g</p></div>
        </div>
        <p className="muted small">Hydration progress: {nutritionSummary.hydration}%</p>
      </Card>
    </section>
  );
}
