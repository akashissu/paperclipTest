# PAP-309 — React Meal Planning App Implementation Plan

**Role:** Architect  
**Phase:** Planning only  
**Scope:** Analyze requirements, inspect repository state, and define a concrete implementation plan for the next role.  
**Constraint:** No product code in this phase.

---

## 1. Repository Assessment

### Current state
- Repository is effectively empty aside from `README.md`.
- No React app scaffold, bundler config, package manager lockfile, styles, or component system exists.
- No prior design language or routing pattern is present.

### Implication
The next phase should assume a **greenfield frontend** and choose a stack optimized for:
- fast delivery
- polished UI
- simple local state
- low dependency overhead
- maintainable component structure

---

## 2. Product Goal

Build a **meal planning interface** with:
- weekly meal calendar
- recipe cards
- grocery list panel
- nutrition summary
- favorites section
- profile area

The product should feel:
- bright
- clean
- friendly
- easy to use
- organized without feeling clinical or over-designed

This should look like a modern consumer wellness / kitchen planning app rather than an enterprise dashboard.

---

## 3. Recommended Technical Stack

### Frontend
- **React 18 + TypeScript**
- **Vite** for a fast greenfield setup
- **Tailwind CSS** or a clean CSS token system for quick polish
- **Lucide React** for iconography
- **date-fns** for weekly calendar and date formatting

### Recommendation
Use:
- **Vite + React + TypeScript**
- **Tailwind CSS** if the implementer is comfortable with it quickly
- otherwise a **modular CSS file with design tokens** is acceptable

### Why
- The app is mostly presentational and local-state driven.
- A heavy state library is unnecessary for the first implementation.
- The UI needs polish more than architectural complexity.

---

## 4. Product Scope Definition

## Core screens / panels
The initial implementation should be a **single-page meal planning app** containing six major areas:

1. **Weekly Meal Calendar**
2. **Recipe Cards / Recipe Suggestions**
3. **Grocery List Panel**
4. **Nutrition Summary**
5. **Favorites Section**
6. **Profile Area**

No backend is required for MVP.
Use realistic local mock data.

---

## 5. Layout Strategy

### Desktop layout
Recommended structure:

- **Top header**
  - app title
  - week selector
  - quick action buttons
  - profile preview

- **Main content split**
  - left/main column:
    - weekly meal planner grid
    - recipe suggestions / cards
  - right sidebar:
    - grocery list
    - nutrition summary
    - favorites
    - mini profile panel

### Mobile / tablet behavior
- stack panels vertically
- weekly calendar becomes scrollable cards or compressed columns
- sidebar sections become full-width blocks below planner

---

## 6. UX and Visual Direction

### Style goals
- soft, bright palette
- rounded cards
- generous spacing
- cheerful but not childish
- strong hierarchy for meals and actions

### Suggested design direction
- background: warm white / pale neutral
- accents: leafy green, citrus yellow, coral, or soft orange
- category coloring by meal type:
  - breakfast = yellow
  - lunch = green
  - dinner = coral
  - snacks = lavender or muted accent

### Typography behavior
- bold, friendly headings
- simple readable body text
- avoid cramped dashboard density

---

## 7. Functional Scope for MVP

### 7.1 Weekly Meal Calendar
Should show:
- days of the week
- meal slots by type (Breakfast, Lunch, Dinner, Snack)
- assigned meals in each slot
- visual distinction between planned vs empty slots

### 7.2 Recipe Cards
Each recipe card should include:
- recipe name
- image
- prep time
- calories
- tags (high protein, vegetarian, quick, etc.)
- favorite affordance
- optional “Add to plan” action

### 7.3 Grocery List Panel
Should present:
- grouped grocery items
- quantity or unit where relevant
- completion state or checkbox styling
- categories like Produce / Protein / Pantry / Dairy

### 7.4 Nutrition Summary
Should summarize:
- daily or weekly calorie estimate
- protein / carbs / fat overview
- hydration or meal completion summary optional

### 7.5 Favorites Section
Should show:
- favorited recipes in compact card or chip format
- quick access visual

### 7.6 Profile Area
Should show:
- user name / avatar
- plan preference (balanced, high protein, vegetarian, etc.)
- calorie target or weekly goal
- simple progress summary

---

## 8. Recommended Component Plan

### App shell
- `App`
- `MealPlannerLayout`
- `TopHeader`
- `SectionHeader`

### Weekly planning
- `WeeklyCalendar`
- `DayColumn`
- `MealSlot`
- `MealPill`

### Recipe discovery
- `RecipeGrid`
- `RecipeCard`
- `TagChip`

### Grocery list
- `GroceryListPanel`
- `GroceryGroup`
- `GroceryItem`

### Nutrition
- `NutritionSummary`
- `MacroBar`
- `SummaryStat`

### Favorites
- `FavoritesSection`
- `FavoriteRecipeItem`

### Profile
- `ProfilePanel`
- `PreferenceChip`
- `GoalStat`

### Shared UI
- `Card`
- `Button`
- `Badge`
- `Avatar`

---

## 9. State and Data Plan

This ticket does not require persistence or API integration. The implementation should use:
- typed mock data modules
- optional lightweight React state for minor interactions

### Recommended mock data entities

#### MealPlanEntry
- id
- day
- mealType
- recipeId
- recipeName
- calories

#### Recipe
- id
- title
- image
- prepTime
- calories
- tags
- favorite

#### GroceryItem
- id
- name
- category
- quantity
- checked

#### NutritionSummary
- calories
- protein
- carbs
- fat
- weeklyAverage

#### UserProfile
- name
- avatar
- planStyle
- calorieTarget
- favoriteCuisine

---

## 10. File Structure Recommendation

```text
src/
  main.tsx
  App.tsx
  index.css or styles.css
  components/
    layout/
      meal-planner-layout.tsx
      top-header.tsx
    planner/
      weekly-calendar.tsx
      day-column.tsx
      meal-slot.tsx
    recipes/
      recipe-grid.tsx
      recipe-card.tsx
    grocery/
      grocery-list-panel.tsx
    nutrition/
      nutrition-summary.tsx
    favorites/
      favorites-section.tsx
    profile/
      profile-panel.tsx
    ui/
      card.tsx
      button.tsx
      badge.tsx
      avatar.tsx
  data/
    meal-planner-data.ts
  types/
    meal-planner.ts
  lib/
    format.ts
```

---

## 11. Interaction Scope

Keep interactions light and safe for MVP.

Recommended interactions:
- highlight favorite recipes
- clickable “Add to plan” buttons (UI-only or minimal local state)
- checkable grocery items
- week selector UI (can be display-only in first pass)

Avoid for now:
- drag and drop scheduling
- full recipe detail pages
- authentication
- persistence/backend sync

---

## 12. Accessibility and Quality Expectations

The next role should ensure:
- readable text contrast
- clear semantic headings
- buttons that look interactive
- responsive stacking on smaller screens
- no tiny click targets
- meal slots visually understandable at a glance

---

## 13. Acceptance Criteria

The issue should be considered implemented when:
- a React app builds and renders successfully
- the UI includes:
  - weekly meal calendar
  - recipe cards
  - grocery list panel
  - nutrition summary
  - favorites section
  - profile area
- the design is bright, clean, and easy to use
- mock data is realistic and coherent
- component structure is modular enough for review
- layout is responsive

---

## 14. Risks and Mitigations

### Risk: planner becomes visually cluttered
**Mitigation:** keep meal slot cards concise and use consistent meal labels.

### Risk: grocery list feels disconnected from meal plan
**Mitigation:** ensure ingredient groupings and recipes visually relate through naming/tags.

### Risk: UI looks like a dashboard instead of a lifestyle app
**Mitigation:** use softer colors, lighter hierarchy, rounded cards, and friendly spacing.

### Risk: too much interaction complexity in first pass
**Mitigation:** prioritize static polish with minimal local state only.

---

## 15. Recommended Build Sequence for Grunt

1. Scaffold Vite React TypeScript app
2. Add styling foundation and design tokens
3. Build shell/header
4. Implement weekly meal calendar
5. Add recipe card section
6. Add grocery list panel
7. Add nutrition summary
8. Add favorites section
9. Add profile area
10. Final responsive and visual polish pass

---

## 16. Handoff by Role

### Grunt
Implement:
- greenfield React app
- bright, clean single-page interface
- typed mock data
- modular components
- responsive layout

### Pedant
Validate:
- responsiveness
- visual consistency
- accessibility contrast
- build integrity
- no broken or misleading interactions

### Scribe
Document:
- run/setup instructions
- feature overview
- design rationale
- release summary / PR narrative later

---

## 17. Final Recommendation

The best implementation for this ticket is a **single-page meal planning app** using **React + TypeScript + Vite**, with a bright, soft visual system, realistic recipe and grocery data, and a clean weekly planner layout. Keep the feature set focused and polished rather than adding complex drag-drop or persistence behaviors.

