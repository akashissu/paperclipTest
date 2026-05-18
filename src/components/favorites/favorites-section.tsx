import { favorites } from '../../data/meal-planner-data';
import { Card } from '../ui/card';

export function FavoritesSection() {
  return (
    <section>
      <div className="section-head"><h2>Favorites</h2></div>
      <Card>
        <ul className="stack-list">
          {favorites.map((recipe) => (
            <li key={recipe.id} className="stack-item">
              <p>{recipe.title}</p>
              <p className="muted small">{recipe.prepTime} min · {recipe.calories} kcal</p>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
