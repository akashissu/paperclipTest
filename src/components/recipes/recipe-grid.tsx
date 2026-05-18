import { Clock3, Heart, Flame } from 'lucide-react';
import { recipes } from '../../data/meal-planner-data';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function RecipeGrid() {
  return (
    <section>
      <div className="section-head"><h2>Recipe ideas</h2></div>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <Card key={recipe.id} className="recipe-card">
            <img src={recipe.image} alt={recipe.title} className="recipe-image" />
            <div className="recipe-body">
              <div className="row-between">
                <h3>{recipe.title}</h3>
                <Heart size={16} className={recipe.favorite ? 'heart-on' : 'heart-off'} />
              </div>
              <div className="meta-row">
                <span><Clock3 size={14} /> {recipe.prepTime} min</span>
                <span><Flame size={14} /> {recipe.calories} kcal</span>
              </div>
              <div className="tag-row">
                {recipe.tags.map((tag) => <Badge key={tag} label={tag} />)}
              </div>
              <Button className="full">Add to plan</Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
