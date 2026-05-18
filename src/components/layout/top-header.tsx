import { CalendarDays, Sparkles } from 'lucide-react';
import { formatToday } from '../../lib/format';
import { Button } from '../ui/button';

export function TopHeader() {
  return (
    <header className="top-header">
      <div>
        <p className="muted">{formatToday()}</p>
        <h1>Weekly Meal Planner</h1>
      </div>
      <div className="header-actions">
        <span className="chip"><CalendarDays size={14} /> This Week</span>
        <Button><Sparkles size={14} /> Generate Plan</Button>
      </div>
    </header>
  );
}
