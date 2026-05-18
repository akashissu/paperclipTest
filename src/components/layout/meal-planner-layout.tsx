import type { PropsWithChildren } from 'react';

export function MealPlannerLayout({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <div className="app-container">{children}</div>
    </div>
  );
}
