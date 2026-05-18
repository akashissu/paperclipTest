import { groceryList } from '../../data/meal-planner-data';
import { Card } from '../ui/card';

export function GroceryListPanel() {
  return (
    <section>
      <div className="section-head"><h2>Grocery list</h2></div>
      <Card>
        <ul className="stack-list">
          {groceryList.map((item) => (
            <li key={item.id} className="stack-item row-between">
              <div>
                <p className={item.checked ? 'checked' : ''}>{item.name}</p>
                <p className="muted small">{item.category}</p>
              </div>
              <span className="qty">{item.quantity}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
