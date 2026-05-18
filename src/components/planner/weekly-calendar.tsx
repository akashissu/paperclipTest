import { meals, weekDays } from '../../data/meal-planner-data';
import { Card } from '../ui/card';

const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'] as const;

export function WeeklyCalendar() {
  return (
    <section>
      <div className="section-head"><h2>Weekly meal calendar</h2></div>
      <Card>
        <div className="calendar-grid">
          {weekDays.map((day) => (
            <div className="day-column" key={day}>
              <h3>{day}</h3>
              {mealTypes.map((mealType) => {
                const slot = meals.find((m) => m.day === day && m.mealType === mealType);
                return (
                  <div className="meal-slot" key={`${day}-${mealType}`}>
                    <p className="slot-label">{mealType}</p>
                    {slot ? (
                      <div>
                        <p className="slot-title">{slot.recipeName}</p>
                        <p className="muted small">{slot.calories} kcal</p>
                      </div>
                    ) : (
                      <p className="muted small">Not planned</p>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
