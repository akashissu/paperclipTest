import { profile } from '../../data/meal-planner-data';
import { Avatar } from '../ui/avatar';
import { Card } from '../ui/card';

export function ProfilePanel() {
  return (
    <section>
      <div className="section-head"><h2>Profile</h2></div>
      <Card>
        <div className="profile-row">
          <Avatar initials={profile.avatar} />
          <div>
            <p className="profile-name">{profile.name}</p>
            <p className="muted small">{profile.planStyle}</p>
          </div>
        </div>
        <p className="muted small">Calorie target: {profile.calorieTarget} kcal</p>
        <p className="muted small">Goal: {profile.goal}</p>
      </Card>
    </section>
  );
}
